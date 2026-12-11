import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Board } from "../../../../types/board.type";

type BoardCardProps = {
  board: Board;
  onDelete: (id: string) => void;
};

function BoardCard({ board, onDelete }: BoardCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader className="flex-row items-start justify-between gap-2">
        <Link to={`/boards/${board.id}`} className="flex-1">
          <CardTitle className="hover:underline">{board.title}</CardTitle>
          <CardDescription className="mt-1">
            {board.tasks.length} Tasks
          </CardDescription>
        </Link>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-destructive"
          aria-label="Board löschen"
          onClick={() => onDelete(board.id)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardHeader>
    </Card>
  );
}

export default BoardCard;
