import {
  ActionIcon,
  Anchor,
  Badge,
  Button,
  Card,
  Code,
  Container,
  Flex,
  Menu,
  Text,
} from "@mantine/core";
import { IconDotsVertical, IconExclamationMark } from "@tabler/icons-react";
import { createFileRoute } from "@tanstack/react-router";
import { createColumnHelper } from "@tanstack/react-table";
import { useMemo } from "react";
import { DataTable } from "~/components/data-table/DataTable.js";
import { tasks } from "~/data/tasks.js";

export const Route = createFileRoute("/_protected/_global/_project/sprint")({
  component: SprintPage,
});

const helper = createColumnHelper<any>();

const statusColors: Record<string, string> = {
  "To Do": "yellow",
  "In Progress": "blue",
  "In Review": "yellow",
  Done: "green",
  "On Hold": "gray",
  Overdue: "red",
};

const codeTypes: Record<string, string> = {
  "In Progress": "B",
  "In Review": "M",
  "On Hold": "B",
  Overdue: "B",
  Done: "T",
};

function SprintPage() {
  const columns = useMemo(
    () => [
      helper.accessor((row) => row.priority, {
        header: "P",
        id: "priority",
        cell: (ctx) => {
          return ctx.getValue() === "High" ? (
            <IconExclamationMark className="w-5 h-5 text-red-600" />
          ) : null;
        },
      }),
      helper.accessor((row) => row._id, {
        header: "Task ID",
        cell: (ctx) => {
          return (
            <div>
              <Anchor href={`/task/${ctx.getValue()}`}>{ctx.getValue()}</Anchor>
              <Text c="gray" size="sm">
                {ctx.row.original.title}
              </Text>
            </div>
          );
        },
      }),
      helper.accessor("estimate", {
        header: "Est.",
        cell: (ctx) => {
          return (
            <Text>
              {new Intl.NumberFormat("en-US", {
                unit: "hour",
                unitDisplay: "narrow",
                style: "unit",
              }).format(Number(ctx.getValue()))}
            </Text>
          );
        },
      }),
      helper.accessor("status", {
        header: "Status",
        cell: (ctx) => {
          const color = statusColors[ctx.getValue()];
          return (
            <Badge color={color} variant="light">
              {ctx.getValue()}
            </Badge>
          );
        },
      }),
      helper.accessor("assignee", {
        header: "Assignee",
      }),
      helper.accessor((row) => row.startDate, {
        header: "Start Date",
        cell: (ctx) => {
          return <Text>{ctx.getValue()?.toLocaleString("en-US")}</Text>;
        },
      }),
      helper.accessor("branch", {
        header: "Code",
        cell: (ctx) => {
          const codeType = codeTypes[ctx.row.original.status];
          if (!codeType) {
            return null;
          }
          return (
            <Text className="text-sm">
              {codeType}:{" "}
              <Anchor href={`/branch/${ctx.getValue()}`}>
                <Code>{ctx.getValue()}</Code>
              </Anchor>
            </Text>
          );
        },
      }),
      helper.accessor("actions", {
        header: "Actions",
        cell: (ctx) => {
          if (ctx.row.original.status === "To Do") {
            return (
              <Flex gap={4} justify="end">
                <Button size="xs" variant="light">
                  Pick
                </Button>
                <Menu position="bottom-end">
                  <Menu.Target>
                    <ActionIcon variant="light">
                      <IconDotsVertical className="w-4 h-4" />
                    </ActionIcon>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item>Assign to another</Menu.Item>
                    <Menu.Item>Move to backlog</Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </Flex>
            );
          }

          if (
            ctx.row.original.status === "In Progress" ||
            ctx.row.original.status === "Overdue"
          ) {
            return (
              <Flex gap={4} justify="end">
                <Button size="xs" variant="light">
                  Request Review
                </Button>
                <Menu position="bottom-end">
                  <Menu.Target>
                    <ActionIcon variant="light">
                      <IconDotsVertical className="w-4 h-4" />
                    </ActionIcon>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item>Hold</Menu.Item>
                    <Menu.Item>Move to backlog</Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </Flex>
            );
          }

          if (ctx.row.original.status === "In Review") {
            return (
              <Flex gap={4} justify="end">
                <Button size="xs" variant="light">
                  Approve
                </Button>
                <Menu position="bottom-end">
                  <Menu.Target>
                    <ActionIcon variant="light">
                      <IconDotsVertical className="w-4 h-4" />
                    </ActionIcon>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item>Need Changes</Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </Flex>
            );
          }

          if (ctx.row.original.status === "Done") {
            return (
              <Flex gap={4} justify="end">
                <Button size="xs" variant="light">
                  Close
                </Button>
              </Flex>
            );
          }

          if (ctx.row.original.status === "On Hold") {
            return (
              <Flex gap={4} justify="end">
                <Button size="xs" variant="light">
                  Continue
                </Button>
                <Menu position="bottom-end">
                  <Menu.Target>
                    <ActionIcon variant="light">
                      <IconDotsVertical className="w-4 h-4" />
                    </ActionIcon>
                  </Menu.Target>
                  <Menu.Dropdown>
                    <Menu.Item>Release</Menu.Item>
                    <Menu.Item>Move to backlog</Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </Flex>
            );
          }

          return null;
        },
      }),
    ],
    [],
  );

  const data = tasks;

  return (
    <div>
      <Container fluid>
        <Card className="bg-white rounded-lg">
          <Card.Section>
            <DataTable data={data} columns={columns} />
          </Card.Section>
        </Card>
      </Container>
    </div>
  );
}
