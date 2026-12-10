import type {
  Board,
  Task,
  TaskFormData,
  TaskStatus,
} from "../types/board.type";

export type BoardDetailAction =
  | { type: "UPDATE_BOARD_NAME"; payload: { title: string } }
  | {
      type: "ADD_TASK";
      payload: { id: string; status: TaskStatus; data: TaskFormData };
    }
  | { type: "DELETE_TASK"; payload: { id: string } }
  | { type: "UPDATE_TASK"; payload: { id: string; data: TaskFormData } };

export function boardDetailReducer(
  board: Board,
  action: BoardDetailAction,
): Board {
  switch (action.type) {
    case "UPDATE_BOARD_NAME":
      return { ...board, title: action.payload.title };
    case "ADD_TASK": {
      const newTask: Task = {
        ...action.payload.data,
        id: action.payload.id,
        status: action.payload.status,
      };
      return { ...board, tasks: [...board.tasks, newTask] };
    }
    case "DELETE_TASK":
      return {
        ...board,
        tasks: board.tasks.filter((task) => task.id !== action.payload.id),
      };
    case "UPDATE_TASK":
      return {
        ...board,
        tasks: board.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, ...action.payload.data }
            : task,
        ),
      };
    default:
      return board;
  }
}
