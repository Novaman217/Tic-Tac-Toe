import { useState } from 'react';
import type { SquareValue, StatKey } from '../types/game';
import { calculateWinner } from '../utils/calculateWinner';
import { Board } from './Board';

interface GameProps {
  onRecordResult: (username: string, result: StatKey) => void;
}

export function Game({ onRecordResult }: GameProps) {
  const [board, setBoard] = useState<SquareValue[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState<boolean>(true);
  const [playerX, setPlayerX] = useState<string>('Player 1');
  const [playerO, setPlayerO] = useState<string>('Player 2');
  const [roundRecorded, setRoundRecorded] = useState<boolean>(false);

  const winResult = calculateWinner(board);
  const winner = winResult?.winner ?? null;
  const winningLine = winResult?.line ?? [];
  const isDraw = !winner && board.every(Boolean);

  const nameX = playerX.trim() || 'Player X';
  const nameO = playerO.trim() || 'Player O';

  function handleClick(i: number) {
    if (winner || board[i]) return;

    const next = board.slice();
    next[i] = xIsNext ? 'X' : 'O';
    setBoard(next);
    setXIsNext(!xIsNext);

    const newWin = calculateWinner(next);
    if (newWin && !roundRecorded) {
      const winnerSymbol = newWin.winner;
      const loserSymbol = winnerSymbol === 'X' ? 'O' : 'X';
      const winnerName = winnerSymbol === 'X' ? nameX : nameO;
      const loserName = loserSymbol === 'X' ? nameX : nameO;

      
      const loserCount = next.filter((sq) => sq === loserSymbol).length;
      const isSquash = loserCount === 0;

      onRecordResult(winnerName, 'wins');
      if (isSquash) {
        onRecordResult(winnerName, 'squashes');
      }
      onRecordResult(loserName, 'losses');
      setRoundRecorded(true);
    }
  }

  function handleReset() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
    setRoundRecorded(false);
  }

  let status: string;
  if (winner) {
    const winnerName = winner === 'X' ? nameX : nameO;
    const loserSymbol = winner === 'X' ? 'O' : 'X';
    const isSquash = board.filter((sq) => sq === loserSymbol).length === 0;
    status = isSquash
      ? `SQUASH! Winner: ${winnerName} (${winner})`
      : `Winner: ${winnerName} (${winner})`;
  } else if (isDraw) {
    status = 'Draw! No stats recorded.';
  } else {
    status = `Next player: ${xIsNext ? `${nameX} (X)` : `${nameO} (O)`}`;
  }

  return (
    <section className="bg-neutral-950 border border-neutral-800 rounded-2xl shadow-xl p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-orange-400 mb-1">
            Player X
          </label>
          <input
            type="text"
            value={playerX}
            onChange={(e) => setPlayerX(e.target.value)}
            placeholder="Enter Player X name"
            className="w-full rounded-lg bg-black border border-neutral-800 px-3 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-amber-300 mb-1">
            Player O
          </label>
          <input
            type="text"
            value={playerO}
            onChange={(e) => setPlayerO(e.target.value)}
            placeholder="Enter Player O name"
            className="w-full rounded-lg bg-black border border-neutral-800 px-3 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-orange-500"
          />
        </div>
      </div>

      <div
        className={`text-center py-2.5 px-4 rounded-xl font-semibold text-sm border ${
          winner
            ? 'bg-orange-600 text-black border-orange-400'
            : isDraw
            ? 'bg-neutral-800 text-amber-300 border-neutral-700'
            : 'bg-black text-orange-300 border-neutral-800'
        }`}
      >
        {status}
      </div>

      <Board
        board={board}
        winningLine={winningLine}
        onSquareClick={handleClick}
      />

      <div className="flex flex-col items-center gap-3 mt-4">
        <button
          type="button"
          onClick={handleReset}
          className="px-5 py-2.5 rounded-lg font-semibold text-sm bg-orange-500 hover:bg-orange-400 text-black hover:scale-105 transition cursor-pointer"
        >
          New Round
        </button>
        <p className="text-xs text-neutral-400 text-center">
          <span className="text-orange-400 font-semibold">Squash:</span> Win a
          game while your opponent scores 0 squares.
        </p>
      </div>
    </section>
  );
}