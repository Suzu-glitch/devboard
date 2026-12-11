import type { Board } from "../types/board.type";

const BOARDS_STORAGE_KEY = "devboard-boards";

export function loadBoards(): Board[] {
  const storedBoards = localStorage.getItem(BOARDS_STORAGE_KEY);
  if (!storedBoards) {
    return [];
  }
  try {
    return JSON.parse(storedBoards) as Board[];
  } catch {
    return [];
  }
}

export function saveBoards(boards: Board[]): void {
  localStorage.setItem(BOARDS_STORAGE_KEY, JSON.stringify(boards));
}
