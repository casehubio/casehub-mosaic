# Avatar Streaming via PushSource — Design Spec

**Issue:** casehubio/casehub-mosaic#307
**Epic:** #301
**Date:** 2026-12-07

## Summary

Replace the avatar's raw WebSocket communication with a split transport architecture: EventStreamController (platform standard) for downstream JSON events (token deltas, responses, timing, errors) and a raw WebSocket for bidirectional audio (mic frames, TTS audio, phonemes) and session commands. This enables token-by-token streaming (typing-effect UX) and aligns the avatar with the platform's established push patterns.

## Architecture

### Split Transport

The avatar uses two transports, composed inside a single `AvatarStreamController`:

1. **EventStreamController** (via EventStreamPool) — downstream JSON events. Topic-based routing via `avatar:{sessionId}:text` and `avatar:{sessionId}:meta`. Connection pooling shared with other push-driven components on the page.

2. **Raw WebSocket** — bidirectional audio stream. Upstream: mic ArrayBuffer frames, session commands (start/stop/text as JSON text frames). Downstream: phoneme frames (JSON text), TTS audio (binary). Preserves WebSocket message ordering for phoneme→audio lipsync pairing.

This follows the Pattern B (domain event notifications) architecture from issue-153. Pattern A (dataset mutations via PushSource) does not apply — avatar events are domain notifications, not dataset CRUD.

### Component Diagram

```
┌─────────────────────────────────────────────────────┐
│                 AvatarStreamController               │
│                (Lit ReactiveController)               │
│                                                       │
│  ┌─────────────────────┐  ┌──────────────────────┐   │
│  │ EventStreamController│  │   Raw WebSocket      │   │
│  │ (via EventStreamPool)│  │   (audio/phonemes/   │   │
│  │                      │  │    commands)          │   │
│  │ Topics:              │  │                      │   │
│  │  avatar:{id}:text    │  │  ↑ mic ArrayBuffer   │   │
│  │  avatar:{id}:meta    │  │  ↑ start/stop/text   │   │
│  │                      │  │  ↓ phonemes (JSON)   │   │
│  │  ↓ delta tokens      │  │  ↓ audio (binary)    │   │
│  │  ↓ final response    │  └──────────────────────┘   │
│  │  ↓ timing/errors     │                             │
│  └─────────────────────┘                              │
└─────────────────────────────────────────────────────┘
```

### Why Split Transport

EventConnection is JSON-only internally (`handleMessage` uses `JSON.parse`, `send` uses `JSON.stringify`). Binary audio frames cannot be transmitted through EventConnection without base64 encoding, which adds ~33% size overhead and continuous encode/decode CPU cost on every audio frame. Keeping binary audio on a raw WebSocket preserves the current zero-copy transfer path.

EventStreamPool provides ref-counted connection sharing — if a pages dashboard embeds avatar alongside other push-driven components (work-item-inbox, kpi-metric-row), they share one WebSocket via the pool. The audio WebSocket is session-specific and cannot be pooled (avatar-specific binary protocol).

## Wire Protocol

### EventStreamController Path (downstream JSON events)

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

### AvatarEventPayload — typed payload for EventStreamController

```typescript
export type AvatarEventPayload =
  | { type: 'delta'; text: string }
  | { type: 'partial'; text: string }
  | { type: 'transcript'; text: string }
  | { type: 'response'; text: string }
  | { type: 'timing'; cleanupMs: number; llmMs: number; ttsMs: number; totalMs: number }
  | { type: 'error'; message: string };
```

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
    eventUrl: string;      // EventStreamController URL (e.g. '/ws/push')
    audioWsUrl: string;    // Raw WebSocket URL (e.g. '/ws/avatar/audio')
    sessionId: string;     // Builds topics: 'avatar:{sessionId}:text', 'avatar:{sessionId}:meta'
    reconnectMs?: number;
  });

  // Lifecycle
  hostConnected(): void;   // connects both transports
  hostDisconnected(): void; // disconnects both

  // Connection state — combined: 'connected' only when both are connected
  get connectionState(): 'connecting' | 'connected' | 'disconnected';

  // Commands (sent via raw WebSocket)
  sendText(text: string, opts?: { llmModel?: string; ttsModel?: string }): void;
  sendStart(opts: { sampleRate: number; llmModel?: string; ttsModel?: string }): void;
  sendStop(): void;
  sendAudio(buffer: ArrayBuffer): void;

  // Config (local state)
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

- `_textStream`: `EventStreamController<AvatarEventPayload>` subscribed to `avatar:{sessionId}:text`
- `_metaStream`: `EventStreamController<AvatarEventPayload>` subscribed to `avatar:{sessionId}:meta`
- `_audioWs`: raw WebSocket to `audioWsUrl`, with reconnection logic (same as current `AvatarWsController._connect`)

### Delta Accumulation

The controller handles EventStreamController events by inspecting `latest` on each host update:

- **`delta`**: if last turn is `{role: 'avatar', status: 'partial'}`, append text to it. Otherwise push a new partial avatar turn.
- **`response`**: if last turn is `{role: 'avatar', status: 'partial'}`, replace with final text. Otherwise push a new final avatar turn.
- **`partial`**: if last turn is `{role: 'user', status: 'partial'}`, replace text. Otherwise push new partial user turn.
- **`transcript`**: if last turn is `{role: 'user', status: 'partial'}`, replace with final text. Otherwise push new final user turn.

The `role` field disambiguates replacement semantics (user partial: speech recognition replaces entire text) from append semantics (avatar partial: text grows with each delta).

Rendering frequency at 30-50 tokens/second is managed by EventStreamController's `batchEvents` option (requestAnimationFrame coalescing) plus Lit's standard update batching.

### Connection State Logic

```
both connected          → 'connected'
either connecting       → 'connecting'
both disconnected       → 'disconnected'
one connected, one not  → 'connecting'
```

## Component Changes

### casehub-avatar-panel (orchestrator)

- Creates `AvatarStreamController` in `connectedCallback` (or receives one via property)
- Implements `AvatarStreamHost` — owns `turns`, `avatarAudioQueue`, `connectionState`
- Removes `AvatarSession` construction and all event listeners
- Config fetch remains a separate REST call to `/api/avatar/config`, triggered by the controller in `hostConnected`
- Passes controller to speech and controls; passes data properties to transcript and avatar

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
- Reads `controller.config` for select options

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

Issue #307 and epic #301 require SSE+WebSocket transport interchangeability. With EventStreamController as the downstream abstraction, avatar gets SSE for free when pages adds an SSE transport option to EventStream. This is a contained pages enhancement (EventStream.connect() selects transport based on URL scheme or config) and should be tracked as a blocking issue on pages. The life app (casehubio/life#143) has a landed SSE endpoint that also requires this pages enhancement.

## Testing

### AvatarStreamController unit tests

- Delta accumulation: `delta` → `delta` → `response` produces correct turn sequence
- Connection state: combined state logic across both transports
- Reconnection: raw WebSocket reconnects independently of EventStreamController
- Phoneme→audio pairing: visemes captured before binary message processing
- Config management: voice/LLM/speed state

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
- `packages/avatar/dist/avatar-ws-controller.js` — current ReactiveController
- `packages/avatar/src/types.ts` — AvatarMessage, ConversationTurn types
- `.casehub-packages/packages/pages-data/dist/event-stream/` — EventStream, EventStreamPool
- `.casehub-packages/packages/pages-component/dist/controller/event-stream-controller.js` — EventStreamController
- `.casehub-packages/packages/pages-data/dist/dataset/external/sources/event-connection.js` — EventConnection (JSON-only transport)
- Issue-153 spec — Pattern A (PushSource) vs Pattern B (EventStreamController) distinction
- casehubio/casehub-mosaic#301 — parent epic
- casehubio/life#143 — SSE endpoint dependency
