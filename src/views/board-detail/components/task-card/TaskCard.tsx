import type { DragEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Task } from "../../../../types/board.type";

type TaskCardProps = {
  task: Task;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
};

function TaskCard({ task, onDelete, onEdit }: TaskCardProps) {
  function handleDragStart(event: DragEvent<HTMLDivElement>) {
    event.dataTransfer.setData("source-status", task.status);
    event.dataTransfer.setData("task-id", task.id);
    event.dataTransfer.effectAllowed = "move";
  }

  return (
    <Card
      draggable
      onDragStart={handleDragStart}
      className="cursor-grab p-3 active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => onEdit(task)}
          className="text-left font-medium hover:underline"
        >
          {task.title}
        </button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-6 w-6"
          aria-label="Task löschen"
          onClick={() => onDelete(task.id)}
        >
          ×
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">{task.description}</p>
      {task.assignedTo && (
        <p className="mt-2 text-xs text-muted-foreground">
          Zugewiesen an: {task.assignedTo}
        </p>
      )}
      {task.deadline && (
        <p className="text-xs text-muted-foreground">
          Deadline: {task.deadline}
        </p>
      )}
    </Card>
  );
}

export default TaskCard;
