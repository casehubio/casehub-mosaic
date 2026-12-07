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
      // Simulate race: user partial arrives but avatar continues
      host.turns = [
        ...host.turns,
        { role: 'user', text: 'hmm', status: 'partial' },
      ];
      // Response should still find the avatar partial before the user turn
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
