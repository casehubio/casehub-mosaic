export interface VisemeFrame {
  viseme: string;
  startMs: number;
  endMs: number;
  weight?: number;
}

export interface PlaybackItem {
  audio: AudioBuffer;
  timeline: VisemeFrame[] | null;
}

interface TurnBase {
  role: 'user' | 'avatar';
  text: string;
  status: 'partial' | 'final';
}

export interface MessageTurn extends TurnBase {
  type?: 'message';
}

export interface ToolCallTurn extends TurnBase {
  type: 'tool-call';
  toolName: string;
  toolArgs?: Record<string, unknown>;
  toolResult?: string;
  toolError?: boolean;
}

export interface ConfirmationTurn extends TurnBase {
  type: 'confirmation';
  confirmationId: string;
  actionDescription: string;
  consequences?: string;
  confirmationStatus: 'pending' | 'confirmed' | 'declined' | 'expired';
  expiresAt?: string;
}

export const KNOWN_CARD_TYPES = [
  'work-item', 'approval-gate', 'commitment', 'gdpr-erasure',
] as const;
export type KnownCardType = typeof KNOWN_CARD_TYPES[number];
export type CardType = KnownCardType | (string & {});

export interface ActionCardTurn extends TurnBase {
  type: 'action-card';
  cardType: CardType;
  cardData: Record<string, unknown>;
  sourceToolCall?: {
    toolName: string;
    toolArgs?: Record<string, unknown>;
  };
}

export type ConversationTurn = MessageTurn | ToolCallTurn | ConfirmationTurn | ActionCardTurn;

export interface AvatarComponentConfig {
  wsUrl?: string;
  avatarUrl: string;
  body?: 'M' | 'F';
  mood?: string;
  cameraView?: 'head' | 'upper' | 'full';
  cameraRotate?: boolean;
  cameraZoom?: boolean;
  cameraPan?: boolean;
  lipsyncLang?: string;
}

export type AvatarMessage =
  | { type: 'start'; sampleRate: number; llmModel?: string; ttsModel?: string }
  | { type: 'stop' }
  | { type: 'text'; text: string; llmModel?: string; ttsModel?: string }
  | { type: 'delta'; text: string }
  | { type: 'partial'; text: string }
  | { type: 'transcript'; text: string }
  | { type: 'response'; text: string }
  | { type: 'phonemes'; data: VisemeFrame[] }
  | { type: 'timing'; cleanupMs: number; llmMs: number; ttsMs: number; totalMs: number }
  | { type: 'error'; message: string };

export type AvatarEventPayload =
  | { type: 'delta'; text: string }
  | { type: 'partial'; text: string }
  | { type: 'transcript'; text: string }
  | { type: 'response'; text: string }
  | { type: 'timing'; cleanupMs: number; llmMs: number; ttsMs: number; totalMs: number }
  | { type: 'error'; message: string };
