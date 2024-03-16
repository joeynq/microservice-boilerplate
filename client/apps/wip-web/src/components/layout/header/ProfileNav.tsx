import { Avatar, Menu, UnstyledButton } from "@mantine/core";
import { Member } from "@sdk/wip";
import { getInitials } from "@shared/utils";
import { Link } from "@tanstack/react-router";
import { useAuth } from "react-oidc-context";

export interface ProfileNavProps {
  user: Member;
}

export function ProfileNav({ user }: ProfileNavProps) {
  const { signoutRedirect } = useAuth();
  return (
    <Menu withArrow position="bottom-end">
      <Menu.Target>
        <UnstyledButton>
          <Avatar>{getInitials(user.firstName, user.lastName)}</Avatar>
        </UnstyledButton>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item component={Link} to="/profile">
          Profile
        </Menu.Item>
        <Menu.Item component={Link} to="/security">
          Security
        </Menu.Item>
        <Menu.Item component="button" onClick={() => signoutRedirect()}>
          Logout
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
