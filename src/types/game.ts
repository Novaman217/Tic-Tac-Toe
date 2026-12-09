export type SquareValue = 'X' | 'O' | null;

export interface PlayerStats {
  username: string;
  wins: number;
  losses: number;
  squashes: number;
}

export type StatKey = 'wins' | 'losses' | 'squashes';