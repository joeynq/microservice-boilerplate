import { Avatar, Burger, Group, Image } from "@mantine/core";
import Logo from "~/assets/Logo.svg?react";

export interface HeaderProps {
  opened: boolean;
  toggle: () => void;
}

export const Header = ({ opened, toggle }: HeaderProps) => {
  return (
    <>
      <Group h="100%" px="md">
        <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
        <Image className="h-8" src={Logo} />
      </Group>
      <Group h="100%" px="md">
        <Avatar color="gray" radius="xl">
          DN
        </Avatar>
      </Group>
    </>
  );
};
