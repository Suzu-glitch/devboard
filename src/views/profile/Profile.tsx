import { useContext, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { UserNameContext } from "../../context/UserNameContext";

function Profile() {
  const { userName, setUserName } = useContext(UserNameContext);
  const [nameDraft, setNameDraft] = useState(userName);
  const [isSaved, setIsSaved] = useState(false);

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

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Profil</h1>
      <Card className="max-w-md">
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
              <Input
                id="userName"
                value={nameDraft}
                onChange={(event) => handleNameChange(event.target.value)}
              />
            </div>
            <div className="flex items-center gap-3">
              <Button type="submit" disabled={!nameDraft.trim()}>
                Speichern
              </Button>
              {isSaved && (
                <span className="text-sm text-muted-foreground">
                  Gespeichert!
                </span>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default Profile;
