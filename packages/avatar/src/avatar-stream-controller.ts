import type { ReactiveController, ReactiveControllerHost } from 'lit';
import type { ConversationTurn, PlaybackItem, VisemeFrame, AvatarEventPayload } from './types.js';
import { EventStream } from '@casehubio/pages-data';

export interface AvatarSessionConfig {
  avatarUrl: string;
  cameraView: string;
  defaultVoice: string;
  defaultSpeed: number;
  minPlaybackRate?: number;
  voices: Array<{ id: string; engine: string; label: string }>;
  llms: Array<{ id: string; label: string }>;
}

export interface AvatarStreamHost extends ReactiveControllerHost {
  turns: ConversationTurn[];
  avatarAudioQueue: PlaybackItem[];
  connectionState: 'connecting' | 'connected' | 'disconnected';
}

export class AvatarStreamController implements ReactiveController {
  private _host: AvatarStreamHost;
  private _eventStream: EventStream<AvatarEventPayload> | null = null;
  private _commandUrl: string;
  private _eventUrl: string;
  private _sessionId: string;
  private _audioWsUrl: string | undefined;
  private _configUrl: string;
  private _reconnectMs: number;

  private _audioWs: WebSocket | null = null;
  private _shouldReconnect = true;
  private _pendingVisemes: VisemeFrame[] | null = null;
  private _audioCtx: AudioContext | null = null;

  private _currentVoice = '';
  private _currentLlm = '';
  private _speed = 0.9;

  config: AvatarSessionConfig | null = null;

  constructor(host: AvatarStreamHost, cfg: {
    eventUrl: string;
    commandUrl: string;
    sessionId: string;
    audioWsUrl?: string;
    configUrl?: string;
    reconnectMs?: number;
  }) {
    if (!cfg.sessionId) throw new Error('AvatarStreamController requires a non-empty sessionId');
    this._host = host;
    this._eventUrl = cfg.eventUrl;
    this._commandUrl = cfg.commandUrl;
    this._sessionId = cfg.sessionId;
    this._audioWsUrl = cfg.audioWsUrl;
    this._configUrl = cfg.configUrl ?? '/api/avatar/config';
    this._reconnectMs = cfg.reconnectMs ?? 2000;
    host.addController(this);
  }

  get currentVoice() { return this._currentVoice; }
  get currentLlm() { return this._currentLlm; }
  get speed() { return this._speed; }

  get connectionState(): 'connecting' | 'connected' | 'disconnected' {
    const raw = this._eventStream?.status ?? 'disconnected';
    const eventStatus = raw === 'reconnecting' ? 'connecting' : raw;
    if (!this._audioWsUrl) return eventStatus;
    const audioState = this._audioWs?.readyState;
    const audioConnected = audioState === WebSocket.OPEN;
    const audioConnecting = audioState === WebSocket.CONNECTING;
    if (eventStatus === 'connected' && audioConnected) return 'connected';
    if (eventStatus === 'disconnected' && !audioConnecting && !audioConnected) return 'disconnected';
    return 'connecting';
  }

  hostConnected(): void {
    this._shouldReconnect = true;
    this._connectEventStream();
    if (this._audioWsUrl) this._connectAudioWs();
    this._fetchConfig();
  }

  hostDisconnected(): void {
    this._eventStream?.disconnect();
    this._eventStream = null;
    this._shouldReconnect = false;
    this._audioWs?.close();
    this._audioWs = null;
  }

  sendText(text: string, opts?: { llmModel?: string; ttsModel?: string }): void {
    const url = `${this._commandUrl}/${this._sessionId}/text`;
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        llmModel: opts?.llmModel ?? this._currentLlm,
        ttsModel: opts?.ttsModel ?? this._currentVoice,
      }),
    }).catch(e => console.error('[AvatarStreamController] sendText error:', e));
  }

  sendStart(opts: { sampleRate: number; llmModel?: string; ttsModel?: string }): void {
    this._sendAudioWs(JSON.stringify({
      type: 'start',
      sampleRate: opts.sampleRate,
      llmModel: opts.llmModel ?? this._currentLlm,
      ttsModel: opts.ttsModel ?? this._currentVoice,
    }));
  }

  sendStop(): void {
    this._sendAudioWs(JSON.stringify({ type: 'stop' }));
  }

  sendAudio(buffer: ArrayBuffer): void {
    if (this._audioWs?.readyState === WebSocket.OPEN) {
      this._audioWs.send(buffer);
    }
  }

  setVoice(voiceId: string): void { this._currentVoice = voiceId; this._host.requestUpdate(); }
  setLlm(llmId: string): void { this._currentLlm = llmId; this._host.requestUpdate(); }
  setSpeed(speed: number): void { this._speed = speed; this._host.requestUpdate(); }

  _processEvent(payload: AvatarEventPayload): void {
    const turns = this._host.turns;
    switch (payload.type) {
      case 'delta': {
        const idx = this._findLastAvatarPartial(turns);
        if (idx >= 0) {
          const prev = turns[idx]!;
          this._host.turns = [...turns.slice(0, idx), { ...prev, text: prev.text + payload.text }, ...turns.slice(idx + 1)];
        } else {
          this._host.turns = [...turns, { role: 'avatar', text: payload.text, status: 'partial' }];
        }
        break;
      }
      case 'response': {
        const idx = this._findLastAvatarPartial(turns);
        if (idx >= 0) {
          this._host.turns = [...turns.slice(0, idx), { role: 'avatar', text: payload.text, status: 'final' }, ...turns.slice(idx + 1)];
        } else {
          this._host.turns = [...turns, { role: 'avatar', text: payload.text, status: 'final' }];
        }
        break;
      }
      case 'partial': {
        this._finalizeAvatarPartialIfNeeded();
        const updated = this._host.turns;
        const last = updated[updated.length - 1];
        if (last && last.role === 'user' && last.status === 'partial') {
          this._host.turns = [...updated.slice(0, -1), { role: 'user', text: payload.text, status: 'partial' }];
        } else {
          this._host.turns = [...updated, { role: 'user', text: payload.text, status: 'partial' }];
        }
        break;
      }
      case 'transcript': {
        this._finalizeAvatarPartialIfNeeded();
        const updated = this._host.turns;
        const last = updated[updated.length - 1];
        if (last && last.role === 'user' && last.status === 'partial') {
          this._host.turns = [...updated.slice(0, -1), { role: 'user', text: payload.text, status: 'final' }];
        } else {
          this._host.turns = [...updated, { role: 'user', text: payload.text, status: 'final' }];
        }
        break;
      }
      case 'timing':
        if (this._host instanceof EventTarget) {
          (this._host as unknown as EventTarget).dispatchEvent(
            new CustomEvent('avatar:timing', { detail: payload, bubbles: true, composed: true }),
          );
        }
        break;
      case 'error':
        if (this._host instanceof EventTarget) {
          (this._host as unknown as EventTarget).dispatchEvent(
            new CustomEvent('avatar:error', { detail: { message: payload.message }, bubbles: true, composed: true }),
          );
        }
        break;
    }
  }

  private _findLastAvatarPartial(turns: ConversationTurn[]): number {
    for (let i = turns.length - 1; i >= 0; i--) {
      const t = turns[i]!;
      if (t.role === 'avatar' && t.status === 'partial') return i;
      if (t.role === 'avatar' && t.status === 'final') return -1;
    }
    return -1;
  }

  private _finalizeAvatarPartialIfNeeded(): void {
    const turns = this._host.turns;
    const idx = this._findLastAvatarPartial(turns);
    if (idx >= 0) {
      const prev = turns[idx]!;
      this._host.turns = [...turns.slice(0, idx), { ...prev, status: 'final' as const }, ...turns.slice(idx + 1)];
    }
  }

  private _syncConnectionState(): void {
    this._host.connectionState = this.connectionState;
  }

  private _connectEventStream(): void {
    const topics = [
      `avatar:${this._sessionId}:text`,
      `avatar:${this._sessionId}:meta`,
    ];
    this._eventStream = new EventStream<AvatarEventPayload>(this._eventUrl, topics, {
      batchEvents: true,
      maxBuffer: 500,
      onChange: () => {
        this._syncConnectionState();
        const latest = this._eventStream?.latest;
        if (latest) {
          this._processEvent(latest);
        }
        this._host.requestUpdate();
      },
      onReconnect: () => {
        this._syncConnectionState();
        this._host.requestUpdate();
      },
    });
    this._eventStream.connect();
  }

  private _connectAudioWs(): void {
    if (!this._audioWsUrl) return;
    const proto = globalThis.location?.protocol === 'https:' ? 'wss:' : 'ws:';
    const host = globalThis.location?.host ?? 'localhost';
    const base = this._audioWsUrl.startsWith('ws') ? this._audioWsUrl : `${proto}//${host}${this._audioWsUrl}`;
    const url = `${base}/${this._sessionId}`;
    this._audioWs = new WebSocket(url);

    this._audioWs.onopen = () => {
      this._syncConnectionState();
      this._host.requestUpdate();
    };

    this._audioWs.onmessage = (evt: MessageEvent) => {
      if (typeof evt.data === 'string') {
        const msg = JSON.parse(evt.data);
        if (msg.type === 'phonemes') {
          this._pendingVisemes = msg.data ?? null;
        }
      } else {
        this._handleBinaryMessage(evt.data as Blob | ArrayBuffer);
      }
    };

    this._audioWs.onclose = () => {
      this._syncConnectionState();
      this._host.requestUpdate();
      if (this._shouldReconnect) {
        setTimeout(() => this._connectAudioWs(), this._reconnectMs);
      }
    };

    this._audioWs.onerror = () => {
      this._syncConnectionState();
      this._host.requestUpdate();
    };
  }

  private async _handleBinaryMessage(data: Blob | ArrayBuffer): Promise<void> {
    const myVisemes = this._pendingVisemes;
    this._pendingVisemes = null;
    if (!this._audioCtx) this._audioCtx = new AudioContext();
    try {
      const arrayBuf = data instanceof Blob ? await data.arrayBuffer() : data;
      const audioBuf = await this._audioCtx.decodeAudioData(arrayBuf.slice(0));
      const item: PlaybackItem = { audio: audioBuf, timeline: myVisemes && myVisemes.length > 0 ? myVisemes : null };
      this._host.avatarAudioQueue = [...this._host.avatarAudioQueue, item];
      this._host.requestUpdate();
    } catch (e) {
      console.error('[AvatarStreamController] audio decode error:', e);
    }
  }

  private _sendAudioWs(data: string): void {
    if (this._audioWs?.readyState === WebSocket.OPEN) {
      this._audioWs.send(data);
    }
  }

  private async _fetchConfig(): Promise<void> {
    try {
      const resp = await fetch(this._configUrl);
      if (resp.ok) {
        this.config = await resp.json() as AvatarSessionConfig;
        this._currentVoice = this.config.defaultVoice ?? '';
        this._speed = this.config.defaultSpeed ?? 0.9;
        if (this.config.llms?.length > 0) {
          this._currentLlm = this.config.llms[0]!.id;
        }
        this._host.requestUpdate();
      }
    } catch { /* config fetch optional */ }
  }
}
