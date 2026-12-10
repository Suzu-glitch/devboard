import type { Board } from "../types/board.type";

export const SAMPLE_BOARDS: Board[] = [
  {
    id: "1",
    title: "Website Relaunch",
    tasks: [
      {
        id: "task-1",
        title: "Wireframes zeichnen",
        description: "Erste Entwürfe für alle Seiten erstellen",
        assignedTo: "Anna",
        deadline: "2026-12-15",
        status: "done",
      },
      {
        id: "task-2",
        title: "Farbschema festlegen",
        description: "Hauptfarben und Schriften auswählen",
        assignedTo: "Ben",
        deadline: "2026-12-20",
        status: "in-progress",
      },
      {
        id: "task-3",
        title: "Startseite bauen",
        description: "Header, Hero und Footer umsetzen",
        deadline: "",
        status: "todo",
      },
      {
        id: "task-4",
        title: "Texte schreiben",
        description: "Inhalte für alle Unterseiten verfassen",
        assignedTo: "Anna",
        deadline: "2027-01-10",
        status: "todo",
      },
    ],
  },
];
