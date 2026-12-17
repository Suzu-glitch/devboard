import { useEffect, useReducer, useState, type FormEvent } from "react";
import { ArrowLeft, Check, Pencil, X } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  deleteTask,
  fetchBoard,
  insertTask,
  updateBoard,
  updateTask,
} from "../../data/boardApi";
import { loadBoards, saveBoards } from "../../data/boardStorage";
import { boardDetailReducer } from "../../hooks/boardDetailReducer";
import BoardColumn from "./components/board-column/BoardColumn";
import TaskDialog from "./components/task-dialog/TaskDialog";
import type {
  Board,
  Task,
  TaskFormData,
  TaskStatus,
} from "../../types/board.type";

type ColumnConfig = {
  title: string;
  status: TaskStatus;
};

const COLUMNS: ColumnConfig[] = [
  { title: "To Do", status: "todo" },
  { title: "In Progress", status: "in-progress" },
  { title: "Done", status: "done" },
];

type BoardDetailContentProps = {
  initialBoard: Board;
};

function BoardDetailContent({ initialBoard }: BoardDetailContentProps) {
  const [board, dispatch] = useReducer(boardDetailReducer, initialBoard);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  useEffect(() => {
    const storedBoards = loadBoards();
    saveBoards(
      storedBoards.map((storedBoard) =>
        storedBoard.id === board.id ? board : storedBoard,
      ),
    );
  }, [board]);

  function handleStartEditingTitle() {
    setTitleDraft(board.title);
    setIsEditingTitle(true);
  }

  async function handleSaveTitle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = titleDraft.trim();
    if (!trimmedTitle) {
      return;
    }

    try {
      await updateBoard(board.id, { title: trimmedTitle });
      dispatch({ type: "UPDATE_BOARD_NAME", payload: { title: trimmedTitle } });
      setIsEditingTitle(false);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleAddTask(status: TaskStatus, data: TaskFormData) {
    try {
      const insertedTask = await insertTask({
        boardId: board.id,
        title: data.title,
        description: data.description,
        assignedTo: data.assignedTo || null,
        deadline: data.deadline || null,
        status,
      });
      dispatch({
        type: "ADD_TASK",
        payload: { id: insertedTask.id, status, data },
      });
    } catch (error) {
      console.error(error);
    }
  }

  async function handleDeleteTask(id: string) {
    try {
      await deleteTask(id);
      dispatch({ type: "DELETE_TASK", payload: { id } });
    } catch (error) {
      console.error(error);
    }
  }

  async function handleMoveTask(id: string, status: TaskStatus) {
    const movedTask = board.tasks.find((task) => task.id === id);
    if (!movedTask || movedTask.status === status) {
      return;
    }

    try {
      await updateTask(id, { status });
      dispatch({ type: "MOVE_TASK", payload: { id, status } });
    } catch (error) {
      console.error(error);
    }
  }

  function handleOpenEditDialog(task: Task) {
    setEditingTask(task);
    setIsEditDialogOpen(true);
  }

  async function handleUpdateTask(data: TaskFormData) {
    if (!editingTask) {
      return;
    }

    const taskId = editingTask.id;

    try {
      await updateTask(taskId, {
        title: data.title,
        description: data.description,
        assignedTo: data.assignedTo || null,
        deadline: data.deadline || null,
      });
      dispatch({ type: "UPDATE_TASK", payload: { id: taskId, data } });
      setIsEditDialogOpen(false);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center gap-4">
        <Link
          to="/boards"
          aria-label="Zurück zur Übersicht"
          className={buttonVariants({ variant: "ghost", size: "icon" })}
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        {isEditingTitle ? (
          <form onSubmit={handleSaveTitle} className="flex items-center gap-2">
            <Input
              value={titleDraft}
              onChange={(event) => setTitleDraft(event.target.value)}
              className="w-64 text-lg font-bold"
              autoFocus
            />
            <Button
              type="submit"
              variant="ghost"
              size="icon"
              aria-label="Speichern"
              disabled={!titleDraft.trim()}
            >
              <Check className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Abbrechen"
              onClick={() => setIsEditingTitle(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </form>
        ) : (
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold">{board.title}</h1>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Titel bearbeiten"
              onClick={handleStartEditingTitle}
            >
              <Pencil className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {COLUMNS.map((column) => (
          <BoardColumn
            key={column.status}
            title={column.title}
            status={column.status}
            tasks={board.tasks.filter((task) => task.status === column.status)}
            onAddTask={(data) => handleAddTask(column.status, data)}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleOpenEditDialog}
            onMoveTask={handleMoveTask}
          />
        ))}
      </div>

      <TaskDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        task={editingTask ?? undefined}
        onSubmit={handleUpdateTask}
      />
    </div>
  );
}

function BoardDetail() {
  const { id } = useParams();
  const [board, setBoard] = useState<Board | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    async function loadBoardFromSupabase() {
      const loadedBoard = id ? await fetchBoard(id) : null;

      if (isCancelled) {
        return;
      }

      setBoard(loadedBoard);
      setIsLoading(false);
    }

    loadBoardFromSupabase();

    return () => {
      isCancelled = true;
    };
  }, [id]);

  if (isLoading) {
    return (
      <p className="p-6 text-center text-muted-foreground">
        Board wird geladen ...
      </p>
    );
  }

  if (!board) {
    return (
      <div className="p-6 text-center">
        <p className="mb-4 text-muted-foreground">Board nicht gefunden.</p>
        <Link to="/boards" className={buttonVariants({ variant: "outline" })}>
          Zurück zur Übersicht
        </Link>
      </div>
    );
  }

  return <BoardDetailContent key={board.id} initialBoard={board} />;
}

export default BoardDetail;
