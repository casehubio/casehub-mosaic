# Avatar Streaming via PushSource — Design Spec

**Issue:** casehubio/casehub-mosaic#307
**Epic:** #301
**Date:** 2026-12-07

## Summary

Replace the avatar's raw WebSocket communication with a split transport architecture: EventStream (pages-data) for downstream JSON events (token deltas, responses, timing, errors) and an optional raw WebSocket for bidirectional audio (mic frames, TTS audio, phonemes) and session commands. This enables token-by-token streaming (typing-effect UX) and aligns the avatar with the platform's established push patterns. Text-only mode (#306) omits the audio WebSocket entirely.

## Architecture

### Split Transport

The avatar uses two transports, composed inside a single `AvatarStreamController`:

1. **EventStream** (via EventStreamPool) — downstream JSON events. Single multi-topic subscription to `avatar:{sessionId}:text` and `avatar:{sessionId}:meta`. Connection pooling shared with other push-driven components on the page.

2. **Raw WebSocket** (optional — omitted in text-only mode) — bidirectional audio stream. Upstream: mic ArrayBuffer frames, session commands (start/stop/text as JSON text frames). Downstream: phoneme frames (JSON text), TTS audio (binary). Preserves WebSocket message ordering for phoneme→audio lipsync pairing.

This follows the Pattern B (domain event notifications) architecture from issue-153. Pattern A (dataset mutations via PushSource) does not apply — avatar events are domain notifications, not dataset CRUD.

### Component Diagram

```
┌──────────────────────────────────────────────────────┐
│                 AvatarStreamController                │
│                (Lit ReactiveController)                │
│                                                        │
│  ┌────────────────────────┐  ┌──────────────────────┐ │
│  │ EventStream             │  │ Raw WebSocket        │ │
│  │ (via EventStreamPool)   │  │ (optional — audio/   │ │
│  │                         │  │  phonemes/commands)  │ │
│  │ Topics:                 │  │                      │ │
│  │  avatar:{id}:text       │  │  ↑ mic ArrayBuffer   │ │
│  │  avatar:{id}:meta       │  │  ↑ start/stop/text   │ │
│  │                         │  │  ↓ phonemes (JSON)   │ │
│  │  ↓ delta tokens         │  │  ↓ audio (binary)    │ │
│  │  ↓ final response       │  └──────────────────────┘ │
│  │  ↓ timing/errors        │                           │
│  └────────────────────────┘                            │
└──────────────────────────────────────────────────────┘
```

### Why Split Transport

EventConnection is JSON-only internally (`handleMessage` uses `JSON.parse`, `send` uses `JSON.stringify`). Binary audio frames cannot be transmitted through EventConnection without base64 encoding, which adds ~33% size overhead and continuous encode/decode CPU cost on every audio frame. Keeping binary audio on a raw WebSocket preserves the current zero-copy transfer path.

EventStreamPool provides ref-counted connection sharing — if a pages dashboard embeds avatar alongside other push-driven components (work-item-inbox, kpi-metric-row), they share one WebSocket via the pool. The audio WebSocket is session-specific and cannot be pooled (avatar-specific binary protocol).

### Why EventStream, not EventStreamController

EventStreamController is the standard Lit ReactiveController wrapper around EventStream, used by issue-153 Pattern B consumers. Avatar streaming cannot use it for two reasons:

1. **Controller composition:** EventStreamController requires a `ReactiveControllerHost` and calls `host.addController(this)`. AvatarStreamController is itself a `ReactiveController` — it cannot be a host to child controllers. Using EventStream directly avoids this composition problem.

2. **Sequential data integrity:** EventStreamController exposes events via `latest` (last event) and `all` (bounded buffer). With `batchEvents: true` (the default), multiple events in one RAF frame overwrite `latest` — only the last survives. For streaming text at 30-50 tokens/second, this silently drops tokens. EventStream's `onChange` callback fires synchronously per-event, allowing the controller to process each delta before the next one arrives.

EventStream provides the same pool sharing, topic matching, and connection lifecycle as EventStreamController. The difference is lifecycle ownership: AvatarStreamController manages `connect()`/`disconnect()` explicitly in `hostConnected`/`hostDisconnected`.

## Wire Protocol

### EventStream Path (downstream JSON events)

Events use the EventConnection wire format (`{op, topic, seq, payload}`):

```json
// Token delta — incremental streaming
{"op": "event", "topic": "avatar:sess-1:text", "seq": 1,
 "payload": {"type": "delta", "text": "Hello"}}

// Final response — marks end of streaming, full text
{"op": "event", "topic": "avatar:sess-1:text", "seq": 3,
 "payload": {"type": "response", "text": "Hello world"}}

// User speech recognition partial
{"op": "event", "topic": "avatar:sess-1:text", "seq": 4,
 "payload": {"type": "partial", "text": "how are"}}

// User speech recognition final
{"op": "event", "topic": "avatar:sess-1:text", "seq": 5,
 "payload": {"type": "transcript", "text": "how are you"}}

// Timing metrics
{"op": "event", "topic": "avatar:sess-1:meta", "seq": 1,
 "payload": {"type": "timing", "cleanupMs": 12, "llmMs": 340, "ttsMs": 180, "totalMs": 532}}

// Error
{"op": "event", "topic": "avatar:sess-1:meta", "seq": 2,
 "payload": {"type": "error", "message": "LLM timeout"}}
```

### Raw WebSocket Path (bidirectional, unchanged format)

```
// Upstream: session commands (JSON text frames)
→ {"type": "start", "sampleRate": 16000, "llmModel": "...", "ttsModel": "..."}
→ {"type": "text", "text": "Hello", "llmModel": "...", "ttsModel": "..."}
→ {"type": "stop"}

// Upstream: mic audio (binary frames)
→ [Float32Array as ArrayBuffer]

// Downstream: phonemes (JSON text frame, always precedes matching audio)
← {"type": "phonemes", "data": [{"viseme": "aa", "startMs": 0, "endMs": 120}]}

// Downstream: TTS audio (binary frame)
← [ArrayBuffer — decoded to AudioBuffer by controller]
```

## Type Changes

### AvatarMessage — add `delta` type

```typescript
export type AvatarMessage =
  | { type: 'start'; sampleRate: number; llmModel?: string; ttsModel?: string }
  | { type: 'stop' }
  | { type: 'text'; text: string; llmModel?: string; ttsModel?: string }
  | { type: 'delta'; text: string }              // NEW — incremental token
  | { type: 'partial'; text: string }
  | { type: 'transcript'; text: string }
  | { type: 'response'; text: string }
  | { type: 'phonemes'; data: VisemeFrame[] }
  | { type: 'timing'; cleanupMs: number; llmMs: number; ttsMs: number; totalMs: number }
  | { type: 'error'; message: string };
```

### AvatarEventPayload — typed payload for EventStream

```typescript
export type AvatarEventPayload =
  | { type: 'delta'; text: string }
  | { type: 'partial'; text: string }
  | { type: 'transcript'; text: string }
  | { type: 'response'; text: string }
  | { type: 'timing'; cleanupMs: number; llmMs: number; ttsMs: number; totalMs: number }
  | { type: 'error'; message: string };
```

**Extensibility for #302 and #304:** `AvatarEventPayload` will be extended with `tool-call` and `confirmation` variants when issues #302 (tool call visibility) and #304 (confirmation flow) are implemented. These are JSON domain events that flow through the same EventStream path. The existing `ToolCallTurn` and `ConfirmationTurn` types in `types.ts` define the render model; corresponding payload variants will carry the wire data. The single-topic EventStream design accommodates new event types without structural changes — dispatch is by `payload.type`, not by topic. The delta accumulation logic in `_processEvent` is a switch on `type` that is extended with new cases per event type.

## AvatarStreamController

Replaces both `AvatarSession` (EventTarget-based) and `AvatarWsController` (ReactiveController-based).

### Host Interface

```typescript
export interface AvatarStreamHost extends ReactiveControllerHost {
  turns: ConversationTurn[];
  avatarAudioQueue: PlaybackItem[];
  connectionState: 'connecting' | 'connected' | 'disconnected';
}
```

### Public API

```typescript
export class AvatarStreamController implements ReactiveController {
  constructor(host: AvatarStreamHost, config: {
    eventUrl: string;      // EventStreamPool URL (e.g. '/ws/push')
    audioWsUrl?: string;   // Raw WebSocket URL (e.g. '/ws/avatar/audio') — omit for text-only mode
    sessionId: string;     // Builds topics: 'avatar:{sessionId}:text', 'avatar:{sessionId}:meta'
    configUrl?: string;    // REST config endpoint (default: '/api/avatar/config')
    reconnectMs?: number;
  });

  // Lifecycle
  hostConnected(): void;   // connects transports, fetches config
  hostDisconnected(): void; // disconnects all

  // Connection state — see §Connection State Logic
  get connectionState(): 'connecting' | 'connected' | 'disconnected';

  // Commands (sent via raw WebSocket)
  // If opts.llmModel or opts.ttsModel is omitted, the controller uses
  // this.currentLlm / this.currentVoice as defaults (matches AvatarSession behaviour).
  sendText(text: string, opts?: { llmModel?: string; ttsModel?: string }): void;
  sendStart(opts: { sampleRate: number; llmModel?: string; ttsModel?: string }): void;
  sendStop(): void;
  sendAudio(buffer: ArrayBuffer): void;

  // Config (local state — fetched internally in hostConnected)
  config: AvatarSessionConfig | null;
  get currentVoice(): string;
  get currentLlm(): string;
  get speed(): number;
  setVoice(voiceId: string): void;
  setLlm(llmId: string): void;
  setSpeed(speed: number): void;
}
```

### Internal Composition

- `_eventStream`: `EventStream<AvatarEventPayload>` subscribed to `['avatar:{sessionId}:text', 'avatar:{sessionId}:meta']` — a single multi-topic stream via EventStreamPool. `maxBuffer: 500` provides ~10–15 seconds of headroom at streaming rates. Configured with `batchEvents: true` for rendering efficiency (RAF coalescing).
- `_audioWs`: raw WebSocket to `audioWsUrl` (if provided), with reconnection logic (same as current `AvatarWsController._connect`). Null when `audioWsUrl` is omitted (text-only mode per #306).

AvatarStreamController uses `EventStream` directly rather than `EventStreamController`. This is deliberate:
- EventStreamController requires a `ReactiveControllerHost` and calls `host.addController(this)`. AvatarStreamController is itself a `ReactiveController`, not a host — it cannot own child controllers.
- EventStream is a plain class with `connect()`/`disconnect()` and no host requirement. AvatarStreamController manages its lifecycle in `hostConnected`/`hostDisconnected`.
- EventStream exposes `onChange` for per-event processing, which is essential for correct delta accumulation (see below).

### Delta Accumulation

**Critical: per-event processing via `onChange`, not deferred `latest` inspection.**

EventStream's `onChange` fires synchronously for each event within the same dispatch cycle. The controller processes each event immediately by reading `latest` in the callback — before the next event in the batch overwrites it.

```typescript
this._eventStream = new EventStream<AvatarEventPayload>(url, topics, {
  batchEvents: true,
  maxBuffer: 500,
  onChange: () => {
    this._processEvent(this._eventStream.latest!);
    this._host.requestUpdate();
  },
});
```

With `batchEvents: true`, EventConnection queues events and dispatches them synchronously in a single `requestAnimationFrame` callback. Each dispatch sets `_latest` and calls `onChange` before the next event fires. Reading `latest` in `onChange` is therefore safe — it holds the current event, not a stale or overwritten value.

**Why not `latest` in the Lit update cycle:** With N events in one RAF batch, Lit's `requestUpdate()` deduplicates to a single microtask update. By the time the update runs, `latest` holds only the Nth event — events 1 through N-1 are silently lost. This would cause jumpy, incomplete streaming instead of smooth token-by-token rendering. Processing in `onChange` avoids this entirely.

**The `onChange` callback must remain synchronous.** Any `await` in the callback would yield control, allowing the next event to overwrite `latest` before it's processed.

The `_processEvent` method applies turn accumulation rules:

- **`delta`**: if last turn is `{role: 'avatar', status: 'partial'}`, append text to it. Otherwise push a new partial avatar turn.
- **`response`**: if last turn is `{role: 'avatar', status: 'partial'}`, replace with final text. Otherwise push a new final avatar turn.
- **`partial`**: if last turn is `{role: 'user', status: 'partial'}`, replace text. Otherwise push new partial user turn.
- **`transcript`**: if last turn is `{role: 'user', status: 'partial'}`, replace with final text. Otherwise push new final user turn.
- **`timing`**, **`error`**: dispatched to host via property updates (timing text, error state).

The `role` field disambiguates replacement semantics (user partial: speech recognition replaces entire text) from append semantics (avatar partial: text grows with each delta).

Rendering frequency at 30-50 tokens/second is managed by `batchEvents: true` (RAF coalescing) plus Lit's standard update batching — the host re-renders at most once per animation frame, even though `_processEvent` may have accumulated multiple deltas.

### Phoneme→Audio Synchronisation

Binary audio handling on the raw WebSocket preserves the existing synchronous viseme capture pattern from `AvatarWsController`:

```typescript
private async _handleBinaryMessage(data: Blob | ArrayBuffer): Promise<void> {
  // Capture visemes SYNCHRONOUSLY before any yield point.
  const myVisemes = this._pendingVisemes;
  this._pendingVisemes = null;

  const arrayBuf = data instanceof Blob ? await data.arrayBuffer() : data;
  const audioBuf = await this._audioCtx.decodeAudioData(arrayBuf.slice(0));
  // myVisemes is safe — subsequent phoneme messages write to _pendingVisemes,
  // not myVisemes, because we captured and nulled before the first await.
  this._host.avatarAudioQueue = [...this._host.avatarAudioQueue,
    { audio: audioBuf, timeline: myVisemes?.length ? myVisemes : null }];
  this._host.requestUpdate();
}
```

This ordering is load-bearing: `_pendingVisemes` is captured and nulled before any `await`. If a subsequent phoneme message arrives while `decodeAudioData` is in progress, it sets a new `_pendingVisemes` without overwriting the already-captured `myVisemes`. Phoneme messages arrive as JSON text frames on the raw WebSocket, always preceding the matching binary audio frame. WebSocket message ordering within a single connection guarantees the phoneme→audio pairing.

### Connection State Logic

Connection state depends on which transports are configured:

**Full mode** (both EventStream and audio WebSocket):
```
both connected          → 'connected'
either connecting       → 'connecting'
both disconnected       → 'disconnected'
one connected, one not  → 'connecting'
```

**Text-only mode** (`audioWsUrl` omitted — per #306):
```
EventStream connected     → 'connected'
EventStream connecting    → 'connecting'
EventStream disconnected  → 'disconnected'
```

When `audioWsUrl` is not provided, the audio WebSocket is not created and the connection state depends solely on EventStream status. The `casehub-avatar-panel.showAvatar` property controls which mode is used — when `showAvatar` is false, `audioWsUrl` should be omitted from the controller config.

## Component Changes

### casehub-avatar-panel (orchestrator)

- Creates `AvatarStreamController` in `connectedCallback` (or receives one via property)
- Implements `AvatarStreamHost` — owns `turns`, `avatarAudioQueue`, `connectionState`
- Removes `AvatarSession` construction and all event listeners
- When `showAvatar` is false, omits `audioWsUrl` from the controller config (text-only mode)
- Passes controller to speech and controls; passes data properties to transcript and avatar

**Config lifecycle:** AvatarStreamController fetches config internally via REST (`/api/avatar/config`) in `hostConnected`. When the fetch completes, the controller sets `this.config` and calls `host.requestUpdate()`. The host re-renders, passing `controller.config` to `casehub-avatar-controls` as a property. No event-based notification (`avatar:config-loaded`) is needed — Lit's reactive update cycle handles propagation. The controller also initialises `currentVoice`, `currentLlm`, and `speed` from config defaults (matching current `AvatarSession._fetchConfig` behaviour).

### casehub-transcript (presentational)

- Drops `session` property and `avatar:turn` event listener
- Takes `turns` as a reactive property (already does)
- No controller dependency

### casehub-avatar (presentational)

- Drops `session` property and `avatar:audio`/`avatar:config-loaded` event listeners
- Takes `audioQueue` as a reactive property (already does)
- No controller dependency

### casehub-speech (commands)

- Property: `controller: AvatarStreamController` (replaces `session: EventTarget`)
- Calls `controller.sendStart()`, `controller.sendStop()`, `controller.sendAudio()`
- Reads `controller.connectionState` for disabled state

### casehub-avatar-controls (commands)

- Property: `controller: AvatarStreamController` (replaces `session: AvatarSession`)
- Calls `controller.setVoice()`, `controller.setLlm()`, `controller.setSpeed()`
- Reads `controller.config` for select options — rendered reactively via Lit property passing from the host, no event listener needed. Renders empty until `controller.config` is non-null (matches current `_config` guard in `render()`).

## Files Deleted

- `packages/avatar/src/avatar-session.ts` — replaced by AvatarStreamController
- `packages/avatar/src/avatar-session.test.ts` — replaced by AvatarStreamController tests

The `avatar-ws-controller` files in `dist/` are build artifacts from a prior version and will be cleaned up by the build.

## Server-Side Contract

The backend must speak two protocols on two endpoints:

1. **EventBroadcaster** on the push WebSocket (e.g. `/ws/push`) — publishes text/meta events in EventConnection wire format (`{op: "event", topic, seq, payload}`). Same pattern as issue-153.

2. **Raw WebSocket** on the audio endpoint (e.g. `/ws/avatar/audio`) — same protocol as today for commands, mic audio, phonemes, and TTS audio.

This is the same EventBroadcaster pattern issue-153 established. Backend PRs land first (cross-repo dependency).

## SSE Path

Issue #307's description includes "Support both SSE and WebSocket as interchangeable transport backends." This implementation covers the WebSocket transport path via EventStream/EventStreamPool. SSE transport interchangeability is tracked separately as **#351** — a contained pages-data enhancement where `EventStream.connect()` selects transport based on URL scheme or config.

**Scope clarification for #307:** This spec's implementation delivers token-by-token streaming via EventStream (WebSocket transport) and can be fully implemented and merged independently. Issue #351 adds SSE as an alternative transport — when it lands, avatar and life consumers get SSE support with no code changes (same EventStream API, different transport). The life app (casehubio/life#143) has a landed SSE endpoint that also depends on #351.

## Testing

### AvatarStreamController unit tests

- Delta accumulation: `delta` → `delta` → `response` produces correct turn sequence
- Batched delta accumulation: N events in one RAF frame all accumulate correctly (no token loss)
- Connection state: combined state logic across both transports
- Connection state (text-only): state depends solely on EventStream when audioWsUrl omitted
- Reconnection: raw WebSocket reconnects independently of EventStream
- Phoneme→audio pairing: visemes captured synchronously before binary message decode
- Config fetch: config loaded in hostConnected, defaults initialised, host updated
- Config defaults: sendText/sendStart include currentVoice/currentLlm when opts omitted

### Component unit tests

- casehub-avatar-panel: creates controller, host properties flow to children
- casehub-speech: calls controller commands
- casehub-avatar-controls: calls controller config methods
- casehub-transcript: renders partial avatar turns (typing effect)
- ARIA assertions for all components

### Integration test

- Full panel with mock server: send text → receive deltas → verify typing effect → receive response → verify final turn

## References

- `packages/avatar/src/avatar-session.ts` — current EventTarget-based session
- `packages/avatar/src/avatar-ws-controller.ts` — current ReactiveController (in .casehub-packages)
- `packages/avatar/src/types.ts` — AvatarMessage, ConversationTurn, ToolCallTurn, ConfirmationTurn types
- `.casehub-packages/packages/pages-data/src/event-stream/event-stream.ts` — EventStream (direct use)
- `.casehub-packages/packages/pages-data/src/event-stream/event-stream-pool.ts` — EventStreamPool (connection sharing)
- `.casehub-packages/packages/pages-data/src/dataset/external/sources/event-connection.ts` — EventConnection (JSON-only transport, batchEvents/RAF coalescing)
- `.casehub-packages/packages/pages-component/src/controller/event-stream-controller.ts` — EventStreamController (not used — see §Internal Composition for rationale)
- Issue-153 spec — Pattern A (PushSource) vs Pattern B (EventStreamController) distinction
- casehubio/casehub-mosaic#301 — parent epic
- casehubio/casehub-mosaic#302 — tool call visibility (future AvatarEventPayload extension)
- casehubio/casehub-mosaic#304 — confirmation flow (future AvatarEventPayload extension)
- casehubio/casehub-mosaic#306 — text-only mode (audioWsUrl optional)
- casehubio/casehub-mosaic#351 — SSE transport option (deferred from #307)
- casehubio/life#143 — SSE endpoint dependency
