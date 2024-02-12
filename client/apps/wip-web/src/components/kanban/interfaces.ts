export enum ListName {
  Backlog = "Backlog",
  ToDo = "To Do",
  Doing = "In Progress",
  Done = "Done",
}

export enum TaskStatus {
  Backlog = "Backlog",
  ToDo = "To Do",
  OnHold = "On Hold",
  ReOpen = "Re-Open",
  InProgress = "In Progress",
  InReview = "In Review",
  Done = "Done",
}

export enum TaskType {
  Feature = "Feature",
  Bug = "Bug",
  Improvement = "Improvement",
  Refactor = "Refactor",
  Documentation = "Documentation",
}

export const taskColors: Record<TaskType, string> = {
  [TaskType.Feature]: "blue",
  [TaskType.Bug]: "red",
  [TaskType.Improvement]: "green",
  [TaskType.Refactor]: "indigo",
  [TaskType.Documentation]: "gray",
};

export const listNameByStatus: Record<TaskStatus, ListName> = {
  [TaskStatus.Backlog]: ListName.Backlog,
  [TaskStatus.ToDo]: ListName.ToDo,
  [TaskStatus.OnHold]: ListName.ToDo,
  [TaskStatus.ReOpen]: ListName.ToDo,
  [TaskStatus.InProgress]: ListName.Doing,
  [TaskStatus.InReview]: ListName.Doing,
  [TaskStatus.Done]: ListName.Done,
};

export interface ITask {
  _id: string;
  title: string;
  description: string;
  status: TaskStatus;
  type: TaskType;
  points?: number;
  critical: boolean;
  dueDate: Date;
  createdAt: Date;
  updatedAt: Date;
  lastNote?: {
    type: "note" | "sos" | "help";
    message: string;
  };
  gitBranch?: string;
  assignee?: {
    _id: string;
    name: string;
    picture?: string;
  };
}
