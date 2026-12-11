import { useContext, useEffect, useState, type FormEvent } from "react";
import { CircleX, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { UserNameContext } from "../../context/UserNameContext";

const SAVED_MESSAGE_DURATION_MS = 2000;

function Profile() {
  const navigate = useNavigate();
  const { userName, setUserName } = useContext(UserNameContext);
  const [nameDraft, setNameDraft] = useState(userName);
  const [isSaved, setIsSaved] = useState(false);
  const [isDiscardDialogOpen, setIsDiscardDialogOpen] = useState(false);

  const hasUnsavedChanges = nameDraft.trim() !== userName;
  const canClear = nameDraft !== "" || userName !== "";

  useEffect(() => {
    if (!isSaved) {
      return;
    }
    const timeoutId = setTimeout(
      () => setIsSaved(false),
      SAVED_MESSAGE_DURATION_MS,
    );
    return () => clearTimeout(timeoutId);
  }, [isSaved]);

  function handleNameChange(value: string) {
    setNameDraft(value);
    setIsSaved(false);
  }

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = nameDraft.trim();
    if (!trimmedName) {
      return;
    }
    setUserName(trimmedName);
    setNameDraft(trimmedName);
    setIsSaved(true);
  }

  function clearUser() {
    setUserName("");
    setNameDraft("");
    setIsSaved(false);
    setIsDiscardDialogOpen(false);
  }

  function handleClearClick() {
    if (hasUnsavedChanges) {
      setIsDiscardDialogOpen(true);
      return;
    }
    clearUser();
  }

  function handleCloseClick() {
    navigate("/boards");
  }

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Profil</h1>
      <Card className="relative max-w-md">
        <button
          type="button"
          aria-label="Profil schließen"
          onClick={handleCloseClick}
          className="absolute right-4 top-4 text-muted-foreground transition-colors hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>
        <CardHeader>
          <CardTitle>Benutzername</CardTitle>
          <CardDescription>
            Lege fest, wie du im Devboard heißt.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-1">
              <label htmlFor="userName" className="text-sm font-medium">
                Benutzername
              </label>
              <div className="relative">
                <Input
                  id="userName"
                  value={nameDraft}
                  onChange={(event) => handleNameChange(event.target.value)}
                  className="pr-10"
                />
                {canClear && (
                  <button
                    type="button"
                    aria-label="Nutzer löschen"
                    onClick={handleClearClick}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-destructive"
                  >
                    <CircleX className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button type="submit" disabled={!nameDraft.trim()}>
                Speichern
              </Button>
              {isSaved && (
                <span className="text-sm text-green-600">Gespeichert!</span>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <Dialog open={isDiscardDialogOpen} onOpenChange={setIsDiscardDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Nutzer wirklich verwerfen?</DialogTitle>
            <DialogDescription>
              Der Name wurde noch nicht gespeichert und geht verloren.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsDiscardDialogOpen(false)}
            >
              Abbrechen
            </Button>
            <Button type="button" variant="destructive" onClick={clearUser}>
              Verwerfen
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Profile;
