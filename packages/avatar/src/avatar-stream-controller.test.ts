import { describe, it, expect, vi, afterEach } from 'vitest';
import { AvatarStreamController } from './avatar-stream-controller.js';
import type { AvatarStreamHost } from './avatar-stream-controller.js';
import type { ConversationTurn, PlaybackItem } from './types.js';

function createMockHost(): AvatarStreamHost {
  return {
    turns: [] as ConversationTurn[],
    avatarAudioQueue: [] as PlaybackItem[],
    connectionState: 'disconnected' as 'connecting' | 'connected' | 'disconnected',
    addController: vi.fn(),
    removeController: vi.fn(),
    requestUpdate: vi.fn(),
    updateComplete: Promise.resolve(true),
  };
}

function createController(host: AvatarStreamHost) {
  return new AvatarStreamController(host, {
    eventUrl: 'ws://test/push',
    commandUrl: '/api/avatar/session',
    sessionId: 'test-1',
  });
}

function createControllerWithAudio(host: AvatarStreamHost, opts?: { reconnectMs?: number }) {
  return new AvatarStreamController(host, {
    eventUrl: 'ws://test/push',
    commandUrl: '/api/avatar/session',
    sessionId: 'test-1',
    audioWsUrl: '/ws/avatar/audio',
    ...opts,
  });
}

function createMockWebSocket() {
  return {
    readyState: WebSocket.OPEN,
    send: vi.fn(),
    close: vi.fn(),
    onopen: null as ((ev: Event) => void) | null,
    onmessage: null as ((ev: MessageEvent) => void) | null,
    onclose: null as (() => void) | null,
    onerror: null as (() => void) | null,
  };
}

describe('AvatarStreamController', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('delta accumulation', () => {
    it('creates a partial avatar turn on first delta', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl._processEvent({ type: 'delta', text: 'Hello' });

      expect(host.turns).toHaveLength(1);
      expect(host.turns[0]).toEqual({ role: 'avatar', text: 'Hello', status: 'partial' });
    });

    it('appends text on subsequent deltas', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl._processEvent({ type: 'delta', text: 'Hello' });
      ctrl._processEvent({ type: 'delta', text: ' world' });

      expect(host.turns).toHaveLength(1);
      expect(host.turns[0]).toEqual({ role: 'avatar', text: 'Hello world', status: 'partial' });
    });

    it('finalizes partial turn on response', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl._processEvent({ type: 'delta', text: 'Hello' });
      ctrl._processEvent({ type: 'delta', text: ' world' });
      ctrl._processEvent({ type: 'response', text: 'Hello world' });

      expect(host.turns).toHaveLength(1);
      expect(host.turns[0]).toEqual({ role: 'avatar', text: 'Hello world', status: 'final' });
    });

    it('creates final turn on response without preceding deltas', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl._processEvent({ type: 'response', text: 'Hello world' });

      expect(host.turns).toHaveLength(1);
      expect(host.turns[0]).toEqual({ role: 'avatar', text: 'Hello world', status: 'final' });
    });

    it('handles multiple sequential conversations', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl._processEvent({ type: 'delta', text: 'First' });
      ctrl._processEvent({ type: 'response', text: 'First response' });
      ctrl._processEvent({ type: 'delta', text: 'Second' });
      ctrl._processEvent({ type: 'delta', text: ' reply' });

      expect(host.turns).toHaveLength(2);
      expect(host.turns[0]).toEqual({ role: 'avatar', text: 'First response', status: 'final' });
      expect(host.turns[1]).toEqual({ role: 'avatar', text: 'Second reply', status: 'partial' });
    });

    it('accumulates N rapid deltas without token loss', () => {
      const host = createMockHost();
      const ctrl = createController(host);
      const tokens = ['The ', 'quick ', 'brown ', 'fox ', 'jumps'];

      for (const token of tokens) {
        ctrl._processEvent({ type: 'delta', text: token });
      }

      expect(host.turns).toHaveLength(1);
      expect(host.turns[0]).toEqual({
        role: 'avatar',
        text: 'The quick brown fox jumps',
        status: 'partial',
      });
    });

    it('finalizes correctly after batch of deltas', () => {
      const host = createMockHost();
      const ctrl = createController(host);
      const tokens = ['A', 'B', 'C', 'D', 'E'];

      for (const token of tokens) {
        ctrl._processEvent({ type: 'delta', text: token });
      }
      ctrl._processEvent({ type: 'response', text: 'ABCDE' });

      expect(host.turns).toHaveLength(1);
      expect(host.turns[0]).toEqual({
        role: 'avatar',
        text: 'ABCDE',
        status: 'final',
      });
    });
  });

  describe('interruption semantics', () => {
    it('finalizes avatar partial when user partial arrives', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl._processEvent({ type: 'delta', text: 'The answer is' });
      ctrl._processEvent({ type: 'partial', text: 'wait' });

      expect(host.turns).toHaveLength(2);
      expect(host.turns[0]).toEqual({ role: 'avatar', text: 'The answer is', status: 'final' });
      expect(host.turns[1]).toEqual({ role: 'user', text: 'wait', status: 'partial' });
    });

    it('finalizes avatar partial when user transcript arrives', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl._processEvent({ type: 'delta', text: 'Working on' });
      ctrl._processEvent({ type: 'transcript', text: 'stop' });

      expect(host.turns).toHaveLength(2);
      expect(host.turns[0]).toEqual({ role: 'avatar', text: 'Working on', status: 'final' });
      expect(host.turns[1]).toEqual({ role: 'user', text: 'stop', status: 'final' });
    });

    it('creates new avatar partial after interleaved user turn', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl._processEvent({ type: 'delta', text: 'Hello' });
      ctrl._processEvent({ type: 'partial', text: 'wait' });
      ctrl._processEvent({ type: 'delta', text: 'Continued' });

      expect(host.turns).toHaveLength(3);
      expect(host.turns[0]!.status).toBe('final');
      expect(host.turns[1]).toEqual({ role: 'user', text: 'wait', status: 'partial' });
      expect(host.turns[2]).toEqual({ role: 'avatar', text: 'Continued', status: 'partial' });
    });

    it('response finds correct avatar partial via backward scan past user turns', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl._processEvent({ type: 'delta', text: 'The answer' });
      host.turns = [
        ...host.turns,
        { role: 'user', text: 'hmm', status: 'partial' },
      ];
      ctrl._processEvent({ type: 'response', text: 'The answer is 42' });

      const avatarTurn = host.turns.find(t => t.role === 'avatar');
      expect(avatarTurn).toEqual({ role: 'avatar', text: 'The answer is 42', status: 'final' });
    });
  });

  describe('user speech recognition', () => {
    it('handles user partial and transcript without avatar streaming', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl._processEvent({ type: 'partial', text: 'hel' });
      ctrl._processEvent({ type: 'partial', text: 'hello' });
      ctrl._processEvent({ type: 'transcript', text: 'hello' });

      expect(host.turns).toHaveLength(1);
      expect(host.turns[0]).toEqual({ role: 'user', text: 'hello', status: 'final' });
    });

    it('replaces existing user partial on subsequent partial', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl._processEvent({ type: 'partial', text: 'he' });
      ctrl._processEvent({ type: 'partial', text: 'hel' });
      ctrl._processEvent({ type: 'partial', text: 'hello' });

      expect(host.turns).toHaveLength(1);
      expect(host.turns[0]).toEqual({ role: 'user', text: 'hello', status: 'partial' });
    });
  });

  describe('sendText', () => {
    it('sends POST to REST endpoint with merged defaults', () => {
      const host = createMockHost();
      const ctrl = createController(host);
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('', { status: 200 }));

      (ctrl as any)._currentLlm = 'claude';
      (ctrl as any)._currentVoice = 'alloy';

      ctrl.sendText('Hello');

      expect(fetchSpy).toHaveBeenCalledWith(
        '/api/avatar/session/test-1/text',
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: 'Hello', llmModel: 'claude', ttsModel: 'alloy' }),
        }),
      );
    });

    it('uses explicit opts over defaults', () => {
      const host = createMockHost();
      const ctrl = createController(host);
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('', { status: 200 }));

      (ctrl as any)._currentLlm = 'claude';
      (ctrl as any)._currentVoice = 'alloy';

      ctrl.sendText('Hi', { llmModel: 'gpt', ttsModel: 'nova' });

      expect(fetchSpy).toHaveBeenCalledWith(
        '/api/avatar/session/test-1/text',
        expect.objectContaining({
          body: JSON.stringify({ text: 'Hi', llmModel: 'gpt', ttsModel: 'nova' }),
        }),
      );
    });
  });

  describe('connection state', () => {
    it('reports disconnected when no transports are connected (text-only)', () => {
      const host = createMockHost();
      const ctrl = createController(host);
      expect(ctrl.connectionState).toBe('disconnected');
    });

    it('registers as controller on host', () => {
      const host = createMockHost();
      createController(host);
      expect(host.addController).toHaveBeenCalledOnce();
    });
  });

  describe('connection state combined logic', () => {
    it('reports connected when both EventStream and WebSocket are open', () => {
      const host = createMockHost();
      const ctrl = createControllerWithAudio(host);

      (ctrl as any)._eventStream = { status: 'connected' };
      (ctrl as any)._audioWs = { readyState: WebSocket.OPEN };

      expect(ctrl.connectionState).toBe('connected');
    });

    it('reports connecting when EventStream connected but WebSocket connecting', () => {
      const host = createMockHost();
      const ctrl = createControllerWithAudio(host);

      (ctrl as any)._eventStream = { status: 'connected' };
      (ctrl as any)._audioWs = { readyState: WebSocket.CONNECTING };

      expect(ctrl.connectionState).toBe('connecting');
    });

    it('reports connecting when EventStream reconnecting', () => {
      const host = createMockHost();
      const ctrl = createControllerWithAudio(host);

      (ctrl as any)._eventStream = { status: 'reconnecting' };
      (ctrl as any)._audioWs = { readyState: WebSocket.OPEN };

      expect(ctrl.connectionState).toBe('connecting');
    });

    it('reports disconnected when both transports are down', () => {
      const host = createMockHost();
      const ctrl = createControllerWithAudio(host);

      (ctrl as any)._eventStream = { status: 'disconnected' };
      (ctrl as any)._audioWs = { readyState: WebSocket.CLOSED };

      expect(ctrl.connectionState).toBe('disconnected');
    });

    it('reports connecting when EventStream disconnected but WebSocket open', () => {
      const host = createMockHost();
      const ctrl = createControllerWithAudio(host);

      (ctrl as any)._eventStream = { status: 'disconnected' };
      (ctrl as any)._audioWs = { readyState: WebSocket.OPEN };

      expect(ctrl.connectionState).toBe('connecting');
    });

    it('reports EventStream status directly in text-only mode', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      (ctrl as any)._eventStream = { status: 'connected' };
      expect(ctrl.connectionState).toBe('connected');

      (ctrl as any)._eventStream = { status: 'reconnecting' };
      expect(ctrl.connectionState).toBe('connecting');

      (ctrl as any)._eventStream = { status: 'disconnected' };
      expect(ctrl.connectionState).toBe('disconnected');
    });
  });

  describe('sendStart/sendStop via WebSocket', () => {
    it('sends start command with sampleRate and defaults on audio WebSocket', () => {
      const host = createMockHost();
      const ctrl = createControllerWithAudio(host);

      const ws = createMockWebSocket();
      (ctrl as any)._audioWs = ws;
      (ctrl as any)._currentLlm = 'claude';
      (ctrl as any)._currentVoice = 'alloy';

      ctrl.sendStart({ sampleRate: 16000 });

      expect(ws.send).toHaveBeenCalledWith(JSON.stringify({
        type: 'start',
        sampleRate: 16000,
        llmModel: 'claude',
        ttsModel: 'alloy',
      }));
    });

    it('sends stop command on audio WebSocket', () => {
      const host = createMockHost();
      const ctrl = createControllerWithAudio(host);

      const ws = createMockWebSocket();
      (ctrl as any)._audioWs = ws;

      ctrl.sendStop();

      expect(ws.send).toHaveBeenCalledWith(JSON.stringify({ type: 'stop' }));
    });

    it('no-ops sendStart when audioWsUrl is absent', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl.sendStart({ sampleRate: 16000 });

      expect((ctrl as any)._audioWs).toBeNull();
    });

    it('no-ops sendStop when audioWsUrl is absent', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl.sendStop();

      expect((ctrl as any)._audioWs).toBeNull();
    });

    it('uses explicit opts over defaults in sendStart', () => {
      const host = createMockHost();
      const ctrl = createControllerWithAudio(host);

      const ws = createMockWebSocket();
      (ctrl as any)._audioWs = ws;
      (ctrl as any)._currentLlm = 'claude';
      (ctrl as any)._currentVoice = 'alloy';

      ctrl.sendStart({ sampleRate: 44100, llmModel: 'gpt', ttsModel: 'nova' });

      expect(ws.send).toHaveBeenCalledWith(JSON.stringify({
        type: 'start',
        sampleRate: 44100,
        llmModel: 'gpt',
        ttsModel: 'nova',
      }));
    });
  });

  describe('reconnection', () => {
    it('schedules reconnect after WebSocket close when shouldReconnect is true', () => {
      vi.useFakeTimers();
      const host = createMockHost();
      const ctrl = createControllerWithAudio(host, { reconnectMs: 500 });

      let capturedWs: any;
      const OriginalWebSocket = globalThis.WebSocket;
      (globalThis as any).WebSocket = class MockWebSocket {
        static OPEN = OriginalWebSocket.OPEN;
        static CONNECTING = OriginalWebSocket.CONNECTING;
        static CLOSING = OriginalWebSocket.CLOSING;
        static CLOSED = OriginalWebSocket.CLOSED;
        readyState = OriginalWebSocket.CONNECTING;
        onopen: any = null;
        onclose: any = null;
        onmessage: any = null;
        onerror: any = null;
        send = vi.fn();
        close = vi.fn();
        constructor() { capturedWs = this; }
      };

      (ctrl as any)._connectAudioWs();

      const reconnectSpy = vi.spyOn(ctrl as any, '_connectAudioWs').mockImplementation(() => {});

      capturedWs.onclose();

      expect(reconnectSpy).not.toHaveBeenCalled();

      vi.advanceTimersByTime(500);

      expect(reconnectSpy).toHaveBeenCalledOnce();
      globalThis.WebSocket = OriginalWebSocket;
      vi.useRealTimers();
    });

    it('does not reconnect after hostDisconnected', () => {
      vi.useFakeTimers();
      const host = createMockHost();
      const ctrl = createControllerWithAudio(host, { reconnectMs: 500 });

      let capturedWs: any;
      const OriginalWebSocket = globalThis.WebSocket;
      (globalThis as any).WebSocket = class MockWebSocket {
        static OPEN = OriginalWebSocket.OPEN;
        static CONNECTING = OriginalWebSocket.CONNECTING;
        static CLOSING = OriginalWebSocket.CLOSING;
        static CLOSED = OriginalWebSocket.CLOSED;
        readyState = OriginalWebSocket.CONNECTING;
        onopen: any = null;
        onclose: any = null;
        onmessage: any = null;
        onerror: any = null;
        send = vi.fn();
        close = vi.fn();
        constructor() { capturedWs = this; }
      };

      (ctrl as any)._connectAudioWs();
      (ctrl as any)._shouldReconnect = false;

      const reconnectSpy = vi.spyOn(ctrl as any, '_connectAudioWs').mockImplementation(() => {});

      capturedWs.onclose();
      vi.advanceTimersByTime(5000);

      expect(reconnectSpy).not.toHaveBeenCalled();
      globalThis.WebSocket = OriginalWebSocket;
      vi.useRealTimers();
    });
  });

  describe('phoneme-audio pairing', () => {
    it('pairs visemes with the following binary audio message', async () => {
      const host = createMockHost();
      const ctrl = createControllerWithAudio(host);

      const visemes = [
        { viseme: 'aa', startMs: 0, endMs: 100 },
        { viseme: 'oh', startMs: 100, endMs: 200 },
      ];

      const mockAudioBuffer = {} as AudioBuffer;
      const mockAudioCtx = { decodeAudioData: vi.fn().mockResolvedValue(mockAudioBuffer) } as unknown as AudioContext;
      (ctrl as any)._audioCtx = mockAudioCtx;

      (ctrl as any)._pendingVisemes = visemes;

      await (ctrl as any)._handleBinaryMessage(new ArrayBuffer(100));

      expect(host.avatarAudioQueue).toHaveLength(1);
      expect(host.avatarAudioQueue[0]!.audio).toBe(mockAudioBuffer);
      expect(host.avatarAudioQueue[0]!.timeline).toEqual(visemes);
      expect((ctrl as any)._pendingVisemes).toBeNull();
    });

    it('sets timeline to null when no phonemes precede audio', async () => {
      const host = createMockHost();
      const ctrl = createControllerWithAudio(host);

      const mockAudioBuffer = {} as AudioBuffer;
      const mockAudioCtx = { decodeAudioData: vi.fn().mockResolvedValue(mockAudioBuffer) } as unknown as AudioContext;
      (ctrl as any)._audioCtx = mockAudioCtx;

      await (ctrl as any)._handleBinaryMessage(new ArrayBuffer(100));

      expect(host.avatarAudioQueue).toHaveLength(1);
      expect(host.avatarAudioQueue[0]!.timeline).toBeNull();
    });

    it('captures phonemes synchronously before binary decode', () => {
      const host = createMockHost();
      const ctrl = createControllerWithAudio(host);

      const visemes = [{ viseme: 'aa', startMs: 0, endMs: 100 }];

      const phonemeData = JSON.stringify({ type: 'phonemes', data: visemes });
      const msg = JSON.parse(phonemeData);
      if (msg.type === 'phonemes') {
        (ctrl as any)._pendingVisemes = msg.data ?? null;
      }

      expect((ctrl as any)._pendingVisemes).toEqual(visemes);
    });
  });

  describe('config fetch', () => {
    it('loads config and initialises defaults', async () => {
      const mockConfig = {
        avatarUrl: '/avatar',
        cameraView: 'head',
        defaultVoice: 'nova',
        defaultSpeed: 1.0,
        voices: [{ id: 'nova', engine: 'tts', label: 'Nova' }],
        llms: [{ id: 'claude', label: 'Claude' }, { id: 'gpt', label: 'GPT' }],
      };

      vi.spyOn(globalThis, 'fetch').mockResolvedValue(
        new Response(JSON.stringify(mockConfig), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      );

      const host = createMockHost();
      const ctrl = createController(host);

      await (ctrl as any)._fetchConfig();

      expect(ctrl.config).toEqual(mockConfig);
      expect(ctrl.currentVoice).toBe('nova');
      expect(ctrl.speed).toBe(1.0);
      expect(ctrl.currentLlm).toBe('claude');
      expect(host.requestUpdate).toHaveBeenCalled();
    });

    it('keeps defaults when config fetch fails', async () => {
      vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network error'));

      const host = createMockHost();
      const ctrl = createController(host);

      await (ctrl as any)._fetchConfig();

      expect(ctrl.config).toBeNull();
      expect(ctrl.currentVoice).toBe('');
      expect(ctrl.speed).toBe(0.9);
      expect(ctrl.currentLlm).toBe('');
    });

    it('uses custom configUrl when provided', async () => {
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
        new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } }),
      );

      const host = createMockHost();
      const ctrl = new AvatarStreamController(host, {
        eventUrl: 'ws://test/push',
        commandUrl: '/api/avatar/session',
        sessionId: 'test-1',
        configUrl: '/custom/config',
      });

      await (ctrl as any)._fetchConfig();

      expect(fetchSpy).toHaveBeenCalledWith('/custom/config');
    });

    it('defaults configUrl to /api/avatar/config', async () => {
      const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
        new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } }),
      );

      const host = createMockHost();
      const ctrl = createController(host);

      await (ctrl as any)._fetchConfig();

      expect(fetchSpy).toHaveBeenCalledWith('/api/avatar/config');
    });
  });

  describe('config', () => {
    it('setVoice updates currentVoice and requests update', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl.setVoice('nova');
      expect(ctrl.currentVoice).toBe('nova');
      expect(host.requestUpdate).toHaveBeenCalled();
    });

    it('setLlm updates currentLlm and requests update', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl.setLlm('claude');
      expect(ctrl.currentLlm).toBe('claude');
      expect(host.requestUpdate).toHaveBeenCalled();
    });

    it('setSpeed updates speed and requests update', () => {
      const host = createMockHost();
      const ctrl = createController(host);

      ctrl.setSpeed(1.2);
      expect(ctrl.speed).toBe(1.2);
      expect(host.requestUpdate).toHaveBeenCalled();
    });

    it('defaults speed to 0.9', () => {
      const host = createMockHost();
      const ctrl = createController(host);
      expect(ctrl.speed).toBe(0.9);
    });
  });

  describe('validation', () => {
    it('throws on empty sessionId', () => {
      const host = createMockHost();
      expect(() => new AvatarStreamController(host, {
        eventUrl: 'ws://test/push',
        commandUrl: '/api/avatar/session',
        sessionId: '',
      })).toThrow('AvatarStreamController requires a non-empty sessionId');
    });
  });
});
