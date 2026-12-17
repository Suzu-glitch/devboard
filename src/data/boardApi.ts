import { supabase } from "../lib/supabase";
import type {
  Database,
  TablesInsert,
  TablesUpdate,
} from "../types/database.types";
import type { Board, Task } from "../types/board.type";

type BoardRow = Database["public"]["Tables"]["boards"]["Row"];
type TaskRow = Database["public"]["Tables"]["tasks"]["Row"];
type BoardWithTasks = BoardRow & { tasks: TaskRow[] };

function mapTask(task: TaskRow): Task {
  return {
    id: task.id,
    title: task.title,
    description: task.description,
    assignedTo: task.assignedTo ?? undefined,
    deadline: task.deadline ?? "",
    status: task.status,
  };
}

function mapBoard(board: BoardWithTasks): Board {
  return {
    id: board.id,
    title: board.title,
    tasks: board.tasks.map(mapTask),
  };
}

export async function fetchBoards(): Promise<Board[] | null> {
  const { data, error } = await supabase
    .from("boards")
    .select("*, tasks(*)")
    .order("created_at", { ascending: true });

  if (error) {
    console.error(error.message);
    return null;
  }

  return data.map(mapBoard);
}

export async function fetchBoard(id: string): Promise<Board | null> {
  const { data, error } = await supabase
    .from("boards")
    .select("*, tasks(*)")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error(error.message);
    return null;
  }

  return data ? mapBoard(data) : null;
}

export async function insertBoard(
  board: TablesInsert<"boards">,
): Promise<Board> {
  const { data, error } = await supabase
    .from("boards")
    .insert(board)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return mapBoard({ ...data, tasks: [] });
}

export async function deleteBoard(id: string): Promise<void> {
  const { error } = await supabase.from("boards").delete().eq("id", id);

  if (error) {
    throw error;
  }
}

export async function updateBoard(
  id: string,
  values: TablesUpdate<"boards">,
): Promise<void> {
  const { error } = await supabase
    .from("boards")
    .update(values)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw error;
  }
}

export async function insertTask(task: TablesInsert<"tasks">): Promise<Task> {
  const { data, error } = await supabase
    .from("tasks")
    .insert(task)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return mapTask(data);
}

export async function updateTask(
  id: string,
  values: TablesUpdate<"tasks">,
): Promise<void> {
  const { error } = await supabase
    .from("tasks")
    .update(values)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw error;
  }
}

export async function deleteTask(id: string): Promise<void> {
  const { error } = await supabase.from("tasks").delete().eq("id", id);

  if (error) {
    throw error;
  }
}
