import { useContext, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { UserNameContext } from "../../../../context/UserNameContext";
import type { Task, TaskFormData } from "../../../../types/board.type";

type TaskFormProps = {
  task?: Task;
  onSubmit: (data: TaskFormData) => void;
  onCancel: () => void;
};

function TaskForm({ task, onSubmit, onCancel }: TaskFormProps) {
  const { userName } = useContext(UserNameContext);
  const isEditing = task !== undefined;
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [assignedTo, setAssignedTo] = useState(task?.assignedTo ?? "");
  const [deadline, setDeadline] = useState(task?.deadline ?? "");

  const assigneeOptions = Array.from(
    new Set([userName, assignedTo].filter((name) => name !== "")),
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      return;
    }
    onSubmit({
      title: trimmedTitle,
      description: description.trim(),
      assignedTo: assignedTo || undefined,
      deadline,
    });
    if (!isEditing) {
      setTitle("");
      setDescription("");
      setAssignedTo("");
      setDeadline("");
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>
          {isEditing ? "Task bearbeiten" : "Neue Task erstellen"}
        </DialogTitle>
        <DialogDescription>
          {isEditing
            ? "Ändere die Details dieser Aufgabe."
            : "Erstelle eine neue Aufgabe für diese Spalte."}
        </DialogDescription>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label htmlFor="taskTitle" className="text-sm font-medium">
            Titel
          </label>
          <Input
            id="taskTitle"
            placeholder="Task-Titel"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            autoFocus
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="taskDescription" className="text-sm font-medium">
            Beschreibung
          </label>
          <Textarea
            id="taskDescription"
            placeholder="Was soll erledigt werden?"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="taskAssignedTo" className="text-sm font-medium">
            Zugewiesen an
          </label>
          <select
            id="taskAssignedTo"
            value={assignedTo}
            onChange={(event) => setAssignedTo(event.target.value)}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">Niemand</option>
            {assigneeOptions.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label htmlFor="taskDeadline" className="text-sm font-medium">
            Deadline
          </label>
          <Input
            id="taskDeadline"
            type="date"
            value={deadline}
            onChange={(event) => setDeadline(event.target.value)}
          />
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={onCancel}>
            Abbrechen
          </Button>
          <Button type="submit" disabled={!title.trim()}>
            {isEditing ? "Speichern" : "Erstellen"}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
}

type TaskDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  task?: Task;
  onSubmit: (data: TaskFormData) => void;
};

function TaskDialog({ open, onOpenChange, task, onSubmit }: TaskDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <TaskForm
          key={task?.id ?? "new"}
          task={task}
          onSubmit={onSubmit}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

export default TaskDialog;
