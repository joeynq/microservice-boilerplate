import { Alert } from "@mantine/core";
import { IconHelp, IconNote, IconSos } from "@tabler/icons-react";

export interface TaskNoteProps {
  message: string;
  type: "note" | "sos" | "help";
}

const NoteIcon = ({ type }: { type: "note" | "sos" | "help" }) => {
  if (type === "note") {
    return <IconNote className="w-6 h-6" />;
  }
  if (type === "sos") {
    return <IconSos className="w-6 h-6" />;
  }
  return <IconHelp className="w-6 h-6" />;
};

const noteColors: Record<string, string> = {
  note: "yellow",
  sos: "red",
  help: "blue",
};

export const TaskNote = ({ message, type }: TaskNoteProps) => {
  return (
    <Alert
      icon={<NoteIcon type={type} />}
      color={noteColors[type]}
      className="p-2"
      classNames={{ icon: "mr-2" }}
    >
      {message}
    </Alert>
  );
};
