import type { SquareValue } from '../types/game';
import Cross from "./Cross"
import Circle from "./Circle"

interface SquareProps {
  value: SquareValue;
}





export function Square({ value }: SquareProps) {
  if (value === 'X') return <Cross />;
  if (value === 'O') return <Circle />;
  return null;
}