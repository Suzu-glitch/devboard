import { useState, type DragEvent } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import TaskCard from "../task-card/TaskCard";
import TaskDialog from "../task-dialog/TaskDialog";
import type {
  Task,
  TaskFormData,
  TaskStatus,
} from "../../../../types/board.type";

type BoardColumnProps = {
  title: string;
  status: TaskStatus;
  tasks: Task[];
  onAddTask: (data: TaskFormData) => void;
  onDeleteTask: (id: string) => void;
  onEditTask: (task: Task) => void;
  onMoveTask: (id: string, status: TaskStatus) => void;
};

function BoardColumn({
  title,
  status,
  tasks,
  onAddTask,
  onDeleteTask,
  onEditTask,
  onMoveTask,
}: BoardColumnProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  function handleDragEnter(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragOver(true);
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) {
      return;
    }
    setIsDragOver(false);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragOver(false);
    const taskId =
      event.dataTransfer.getData("task-id") ||
      event.dataTransfer.getData("text/plain");
    console.log("drop", { taskId, status });
    if (taskId) {
      onMoveTask(taskId, status);
    }
  }

  function handleCreateTask(data: TaskFormData) {
    onAddTask(data);
    setIsCreateDialogOpen(false);
  }

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        "rounded-lg border bg-muted/50 transition-colors",
        isDragOver && "border-primary bg-accent",
      )}
    >
      <div className="flex items-center justify-between border-b px-3 py-2">
        <h2 className="text-sm font-semibold">
          {title}{" "}
          <span className="font-normal text-muted-foreground">
            {tasks.length}
          </span>
        </h2>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          aria-label="Task hinzufügen"
          onClick={() => setIsCreateDialogOpen(true)}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex flex-col gap-2 p-3">
        {tasks.length === 0 ? (
          <p className="py-6 text-center text-xs text-muted-foreground">
            Keine Tasks vorhanden
          </p>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDeleteTask}
              onEdit={onEditTask}
            />
          ))
        )}
      </div>
      <TaskDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onSubmit={handleCreateTask}
      />
    </div>
  );
}

export default BoardColumn;
