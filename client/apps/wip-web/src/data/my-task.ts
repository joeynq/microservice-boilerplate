import { faker } from "@faker-js/faker";
import { ITask, TaskStatus, TaskType } from "~/components/kanban/interfaces.js";

export const myTasks = Array(20)
  .fill(0)
  .map<ITask>((_, index) => {
    return {
      _id: `FM-${index}`,
      title: faker.lorem.words(5),
      description: faker.lorem.paragraph(),
      status: faker.helpers.arrayElement(Object.values(TaskStatus)),
      type: faker.helpers.arrayElement(Object.values(TaskType)),
      points: faker.number.int({ min: 1, max: 8 }),
      critical: faker.datatype.boolean(),
      assignee: {
        _id: faker.internet.email(),
        name: faker.person.fullName(),
        avatar: faker.image.avatar(),
      },
      dueDate: faker.date.future(),
      createdAt: faker.date.past(),
      updatedAt: faker.date.recent(),
      lastNote: {
        type: faker.helpers.arrayElement(["note", "sos", "help"]),
        message: faker.lorem.sentence(),
      },
      gitBranch: `feat/${faker.git.branch()}`,
    };
  });
