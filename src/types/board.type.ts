export type TaskStatus = "todo" | "in-progress" | "done";

export type Task = {
  id: string;
  title: string;
  description: string;
  assignedTo?: string;
  deadline: string;
  status: TaskStatus;
};

export type Board = {
  id: string;
  title: string;
  tasks: Task[];
};

export type TaskFormData = Pick<
  Task,
  "title" | "description" | "deadline" | "assignedTo"
>;
