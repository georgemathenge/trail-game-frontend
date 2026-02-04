// src/types/index.ts

export interface GameTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
  bestFor: string[];
  minPlayers: number;
  maxPlayers: number;
  estimatedDuration: string;
  settings: {
    isSequential: boolean;
    allowSkipping: boolean;
    requirePhotoProof: boolean;
    requireGpsProof: boolean;
    scoringMethod: string;
    maxTeamSize: number;
    [key: string]: any;
  };
  checkpointTypes: string[];
  recommendedCheckpoints: string;
}

export interface Checkpoint {
  id: string;
  title: string;
  clue: string;
  task: string;
  points: number;
  location: { lat: number; lng: number };
  verificationType: 'photo' | 'gps' | 'quiz' | 'qr';
  hint?: string;
}