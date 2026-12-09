import type { PlayerStats } from '../types/game';
import { PlayerRow } from './PlayerRow';
import { DeleteControls } from './DeleteControls';

interface LeaderboardProps {
  leaderboard: PlayerStats[];
  onKeepTop3: () => void;
  onDeleteAll: () => void;
}

export function Leaderboard({
  leaderboard,
  onKeepTop3,
  onDeleteAll,
}: LeaderboardProps) {
  const sortedPlayers = [...leaderboard].sort(
    (a, b) =>
      b.wins - a.wins || b.squashes - a.squashes || a.losses - b.losses
  );

  return (
    <section className="bg-neutral-950 border border-neutral-800 rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h2 className="text-lg font-bold text-orange-400">Leaderboard</h2>
          <p className="text-xs text-neutral-400">
            Ranked by Wins &rarr; Squashes &rarr; Fewest Losses
          </p>
        </div>

        <DeleteControls
          hasPlayers={leaderboard.length > 0}
          onKeepTop3={onKeepTop3}
          onDeleteAll={onDeleteAll}
        />
      </div>

      {sortedPlayers.length === 0 ? (
        <div className="text-center py-10 px-4 rounded-xl border border-dashed border-neutral-800 bg-black">
          <p className="text-sm text-neutral-400">
            No stats yet. Finish a game to record results!
          </p>
        </div>
      ) : (
        <ul className="space-y-2">
          {sortedPlayers.map((player, index) => (
            <PlayerRow
              key={player.username}
              rank={index + 1}
              player={player}
            />
          ))}
        </ul>
      )}
    </section>
  );
}