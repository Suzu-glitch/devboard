import { useEffect, useReducer, useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { deleteBoard, fetchBoards, insertBoard } from "../../data/boardApi";
import { saveBoards } from "../../data/boardStorage";
import { boardsOverviewReducer } from "../../hooks/boardsOverviewReducer";
import BoardCard from "./components/board-card/BoardCard";

function BoardOverview() {
  const [boards, dispatch] = useReducer(boardsOverviewReducer, []);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [boardName, setBoardName] = useState("");

  useEffect(() => {
    async function loadBoardsFromSupabase() {
      const loadedBoards = await fetchBoards();

      if (!loadedBoards) {
        return;
      }

      dispatch({ type: "SET_BOARDS", payload: { boards: loadedBoards } });
      setIsLoaded(true);
    }

    loadBoardsFromSupabase();
  }, []);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    saveBoards(boards);
  }, [boards, isLoaded]);

  function handleDialogOpenChange(isOpen: boolean) {
    setIsDialogOpen(isOpen);
    if (!isOpen) {
      setBoardName("");
    }
  }

  async function handleCreateBoard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = boardName.trim();
    if (!trimmedName) {
      return;
    }

    try {
      const insertedBoard = await insertBoard({ title: trimmedName });
      dispatch({
        type: "ADD_BOARD",
        payload: { id: insertedBoard.id, title: insertedBoard.title },
      });
      handleDialogOpenChange(false);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleDeleteBoard(id: string) {
    try {
      await deleteBoard(id);
      dispatch({ type: "DELETE_BOARD", payload: { id } });
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Meine Boards</h1>
        <Button type="button" onClick={() => setIsDialogOpen(true)}>
          <Plus className="h-4 w-4" />
          Neues Board
        </Button>
      </div>

      {boards.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          Noch keine Boards vorhanden.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {boards.map((board) => (
            <BoardCard
              key={board.id}
              board={board}
              onDelete={handleDeleteBoard}
            />
          ))}
        </div>
      )}

      <Dialog open={isDialogOpen} onOpenChange={handleDialogOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Neues Board erstellen</DialogTitle>
            <DialogDescription>Gib dem Board einen Namen.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateBoard} className="space-y-4">
            <Input
              placeholder="Board-Name"
              value={boardName}
              onChange={(event) => setBoardName(event.target.value)}
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleDialogOpenChange(false)}
              >
                Abbrechen
              </Button>
              <Button type="submit" disabled={!boardName.trim()}>
                Erstellen
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default BoardOverview;
