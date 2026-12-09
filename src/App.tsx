import { useState, useEffect } from 'react';
import type { PlayerStats, StatKey } from './types/game';
import { Game } from './Components/Game';
import { Leaderboard } from "./Components/Leaderboard";

const STORAGE_KEY = 'ttt-leaderboard';

export function App() {
  const [leaderboard, setLeaderboard] = useState<PlayerStats[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as PlayerStats[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leaderboard));
  }, [leaderboard]);

  function recordResult(username: string, result: StatKey) {
    setLeaderboard((prev) => {
      const existing = prev.find(
        (p) => p.username.toLowerCase() === username.toLowerCase()
      );

      if (existing) {
        return prev.map((p) =>
          p.username.toLowerCase() === username.toLowerCase()
            ? { ...p, [result]: p[result] + 1 }
            : p
        );
      }

      return [
        ...prev,
        {
          username,
          wins: 0,
          losses: 0,
          squashes: 0,
          [result]: 1,
        },
      ];
    });
  }

  function handleKeepTop3() {
    if (!window.confirm('Keep only the top 3 players on the leaderboard?')) {
      return;
    }
    const top3 = [...leaderboard]
      .sort(
        (a, b) =>
          b.wins - a.wins || b.squashes - a.squashes || a.losses - b.losses
      )
      .slice(0, 3);
    setLeaderboard(top3);
  }

  function handleDeleteAll() {
    if (!window.confirm('Delete all leaderboard stats?')) {
      return;
    }
    setLeaderboard([]);
  }

  return (
    <div className="min-h-screen bg-black text-neutral-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600">
            Dashon&apos;s Tic Tac Toe
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            Play rounds, track squashes, and climb the leaderboard.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <Game onRecordResult={recordResult} />
          <Leaderboard
            leaderboard={leaderboard}
            onKeepTop3={handleKeepTop3}
            onDeleteAll={handleDeleteAll}
          />
        </main>
      </div>
    </div>
  );
}

export default App;