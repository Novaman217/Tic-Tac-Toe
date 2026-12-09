import type { SquareValue } from '../types/game';
import { Square } from './Square';

interface BoardProps {
  board: SquareValue[];
  winningLine: number[];
  onSquareClick: (index: number) => void;
}

export function Board({ board, winningLine, onSquareClick }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto my-5">
      {board.map((value, i) => {
        const isWinningSquare = winningLine.includes(i);
        return (
          <button
            key={i}
            type="button"
            onClick={() => onSquareClick(i)}
            aria-label={`Square ${i + 1}${value ? `: ${value}` : ''}`}
            className={`h-24 w-24 flex items-center justify-center rounded-xl border transition duration-150 cursor-pointer ${
              isWinningSquare
                ? 'bg-orange-600/30 border-orange-400 shadow-lg shadow-orange-500/20'
                : 'bg-black border-neutral-800 hover:border-orange-500/70 hover:bg-neutral-900'
            }`}
          >
            <Square value={value} />
          </button>
        );
      })}
    </div>
  );
}