import type { PlayerStats } from '../types/game';

interface PlayerRowProps {
  rank: number;
  player: PlayerStats;
}

export function PlayerRow({ rank, player }: PlayerRowProps) {
  return (
    <li className="flex items-center justify-between p-3 rounded-lg bg-black odd:bg-neutral-900 border border-neutral-800/80">
      <div className="flex items-center gap-3 min-w-0">
        <span className="w-7 h-7 flex items-center justify-center rounded-full bg-orange-500/20 text-orange-400 font-bold text-xs shrink-0">
          #{rank}
        </span>
        <span className="font-semibold text-white truncate">
          {player.username}
        </span>
      </div>

      <div className="flex items-center gap-3 text-xs font-medium shrink-0">
        <span className="text-orange-400">W: {player.wins}</span>
        <span className="text-amber-300">SQ: {player.squashes}</span>
        <span className="text-neutral-400">L: {player.losses}</span>
      </div>
    </li>
  );
}