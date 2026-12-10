import { useReducer, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SAMPLE_BOARDS } from "../../data/sample-boards";
import { boardDetailReducer } from "../../hooks/boardDetailReducer";
import BoardColumn from "./components/board-column/BoardColumn";
import TaskDialog from "./components/task-dialog/TaskDialog";
import type { Task, TaskFormData, TaskStatus } from "../../types/board.type";

type ColumnConfig = {
  title: string;
  status: TaskStatus;
};

const COLUMNS: ColumnConfig[] = [
  { title: "To Do", status: "todo" },
  { title: "In Progress", status: "in-progress" },
  { title: "Done", status: "done" },
];

function BoardDetail() {
  const [board, dispatch] = useReducer(boardDetailReducer, SAMPLE_BOARDS[0]);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  function handleStartEditingTitle() {
    setTitleDraft(board.title);
    setIsEditingTitle(true);
  }

  function handleSaveTitle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = titleDraft.trim();
    if (!trimmedTitle) {
      return;
    }
    dispatch({ type: "UPDATE_BOARD_NAME", payload: { title: trimmedTitle } });
    setIsEditingTitle(false);
  }

  function handleAddTask(status: TaskStatus, data: TaskFormData) {
    dispatch({
      type: "ADD_TASK",
      payload: { id: crypto.randomUUID(), status, data },
    });
  }

  function handleDeleteTask(id: string) {
    dispatch({ type: "DELETE_TASK", payload: { id } });
  }

  function handleOpenEditDialog(task: Task) {
    setEditingTask(task);
    setIsEditDialogOpen(true);
  }

  function handleUpdateTask(data: TaskFormData) {
    if (!editingTask) {
      return;
    }
    dispatch({ type: "UPDATE_TASK", payload: { id: editingTask.id, data } });
    setIsEditDialogOpen(false);
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center gap-4">
        <Link
          to="/boards"
          className={buttonVariants({ variant: "outline", size: "sm" })}
        >
          Zurück
        </Link>
        {isEditingTitle ? (
          <form onSubmit={handleSaveTitle} className="flex items-center gap-2">
            <Input
              value={titleDraft}
              onChange={(event) => setTitleDraft(event.target.value)}
              className="w-64 text-lg font-bold"
              autoFocus
            />
            <Button type="submit" disabled={!titleDraft.trim()}>
              Speichern
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsEditingTitle(false)}
            >
              Abbrechen
            </Button>
          </form>
        ) : (
          <>
            <h1 className="text-2xl font-bold">{board.title}</h1>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleStartEditingTitle}
            >
              Bearbeiten
            </Button>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {COLUMNS.map((column) => (
          <BoardColumn
            key={column.status}
            title={column.title}
            tasks={board.tasks.filter((task) => task.status === column.status)}
            onAddTask={(data) => handleAddTask(column.status, data)}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleOpenEditDialog}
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

export default BoardDetail;
