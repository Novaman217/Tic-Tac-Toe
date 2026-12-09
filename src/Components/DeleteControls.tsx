interface DeleteControlsProps {
  hasPlayers: boolean;
  onKeepTop3: () => void;
  onDeleteAll: () => void;
}

export function DeleteControls({
  hasPlayers,
  onKeepTop3,
  onDeleteAll,
}: DeleteControlsProps) {
  if (!hasPlayers) return null;

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onKeepTop3}
        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-orange-500/15 text-orange-400 border border-orange-500/40 hover:bg-orange-500 hover:text-black hover:scale-105 transition cursor-pointer"
      >
        Keep Top 3
      </button>
      <button
        type="button"
        onClick={onDeleteAll}
        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-neutral-900 text-neutral-300 border border-neutral-700 hover:border-red-500 hover:text-red-400 hover:scale-105 transition cursor-pointer"
      >
        Delete All
      </button>
    </div>
  );
}