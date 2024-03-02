import { Avatar, Card, Flex, Text } from "@mantine/core";
import { Connector } from "@sdk/wip";
import clsx from "clsx";

export interface ConnectorCardProps {
  connector: Connector;
  selected?: boolean;
}

export const ConnectorCard = ({ connector, selected }: ConnectorCardProps) => {
  return (
    <Card
      withBorder
      key={connector.name}
      shadow="sm"
      padding="sm"
      className={clsx(
        "w-full space-y-4 border-slate-200 hover:border-sky-500",
        {
          "bg-sky-50 border-sky-500": selected,
        },
      )}
    >
      <Card.Section inheritPadding my={0}>
        <Flex gap="sm" align="center">
          <Avatar src={connector.logoUrl} alt={connector.title} size="sm" />
          <Text size="sm" className="line-clamp-1">
            {connector.title}
          </Text>
        </Flex>
      </Card.Section>
    </Card>
  );
};
