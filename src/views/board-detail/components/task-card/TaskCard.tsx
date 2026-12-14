import type { DragEvent } from "react";
import { Calendar, CircleUser, GripVertical, Trash2 } from "lucide-react";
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
    event.dataTransfer.setData("text/plain", task.id);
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
      <div className="flex items-start gap-2">
        <GripVertical className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
        <div className="min-w-0 flex-1">
          <h3
            onClick={() => onEdit(task)}
            className="cursor-pointer text-sm font-medium hover:underline"
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
              {task.description}
            </p>
          )}
          {task.assignedTo && (
            <div className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
              <CircleUser className="h-3 w-3" />
              {task.assignedTo}
            </div>
          )}
          {task.deadline && (
            <div className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {new Date(task.deadline).toLocaleDateString("de-DE")}
            </div>
          )}
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-muted-foreground hover:text-destructive"
          aria-label="Task löschen"
          onClick={() => onDelete(task.id)}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    </Card>
  );
}

export default TaskCard;
