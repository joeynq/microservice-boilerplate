import { ScrollArea, Stack } from "@mantine/core";

export interface MainProps {
  children: React.ReactNode;
}

export const Main = (props: MainProps) => {
  console.log(props);
  return (
    <Stack component="main" className="overflow-hidden grow">
      <ScrollArea>{props.children}</ScrollArea>
    </Stack>
  );
};
