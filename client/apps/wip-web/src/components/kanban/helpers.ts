import { ITask, TaskStatus, listNameByStatus } from "./interfaces";

export function sortTasksByStatus(tasks: ITask[]): ITask[] {
  return tasks.sort((a, b) => {
    const statusOrder = {
      [TaskStatus.InProgress]: 0,
      [TaskStatus.OnHold]: 1,
      [TaskStatus.ToDo]: 2,
      [TaskStatus.ReOpen]: 3,
      [TaskStatus.InReview]: 4,
      [TaskStatus.Backlog]: 5,
      [TaskStatus.Done]: 6,
    };
    return statusOrder[a.status] - statusOrder[b.status];
  });
}

export function splitTasksToList(
  tasks: ITask[],
  listOrder?: string[],
): Record<string, ITask[]> {
  const lists = tasks.reduce(
    (acc, task) => {
      const listName = listNameByStatus[task.status];
      if (acc[listName]) {
        acc[listName].push(task);
        acc[listName] = sortTasksByStatus(acc[listName]);
      } else {
        acc[listName] = [task];
      }
      return acc;
    },
    {} as Record<string, ITask[]>,
  );

  if (listOrder) {
    return listOrder.reduce(
      (acc, list) => {
        if (lists[list]) {
          acc[list] = lists[list];
        }
        return acc;
      },
      {} as Record<string, ITask[]>,
    );
  }

  return lists;
}
