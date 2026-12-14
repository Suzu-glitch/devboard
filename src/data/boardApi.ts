import { supabase } from "../lib/supabase";
import type { Board } from "../types/board.type";

export async function fetchBoards(): Promise<Board[] | null> {
  const { data, error } = await supabase
    .from("boards")
    .select("*, tasks(*)")
    .order("created_at", { ascending: true });

  if (error) {
    console.error(error.message);
    return null;
  }

  return data.map((board) => ({
    id: board.id,
    title: board.title,
    tasks: board.tasks.map((task) => ({
      id: task.id,
      title: task.title,
      description: task.description,
      assignedTo: task.assignedTo ?? undefined,
      deadline: task.deadline ?? "",
      status: task.status,
    })),
  }));
}

export async function deleteBoard(id: string): Promise<void> {
  const { error } = await supabase.from("boards").delete().eq("id", id);

  if (error) {
    throw error;
  }
}
