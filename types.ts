
export enum GameMode {
  IDLE = 'IDLE',
  NEON_DASH = 'NEON_DASH',
  TEXT_ADVENTURE = 'TEXT_ADVENTURE',
  PATTERN_NEXUS = 'PATTERN_NEXUS',
  SNAKE_IO = 'SNAKE_IO'
}

export interface GameState {
  score: number;
  highScore: number;
  isPlaying: boolean;
  gameOver: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface GameMetadata {
  id: GameMode;
  title: string;
  description: string;
  icon: string;
  color: string;
}
