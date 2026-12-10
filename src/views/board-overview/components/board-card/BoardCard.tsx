import type { Board } from "../../../../types/board.type";

type BoardCardProps = {
  board: Board;
};

function BoardCard({ board }: BoardCardProps) {
  return (
    <div className="rounded-lg border border-gray-300 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold">{board.title}</h2>
      <p className="text-sm text-gray-500">{board.tasks.length} Tasks</p>
    </div>
  );
}

export default BoardCard;
