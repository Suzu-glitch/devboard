import type { Board } from "../types/board.type";

export type BoardsOverviewAction =
  | { type: "SET_BOARDS"; payload: { boards: Board[] } }
  | { type: "ADD_BOARD"; payload: { id: string; title: string } }
  | { type: "DELETE_BOARD"; payload: { id: string } };

export function boardsOverviewReducer(
  boards: Board[],
  action: BoardsOverviewAction,
): Board[] {
  switch (action.type) {
    case "SET_BOARDS":
      return action.payload.boards;
    case "ADD_BOARD":
      return [
        ...boards,
        { id: action.payload.id, title: action.payload.title, tasks: [] },
      ];
    case "DELETE_BOARD":
      return boards.filter((board) => board.id !== action.payload.id);
    default:
      return boards;
  }
}
