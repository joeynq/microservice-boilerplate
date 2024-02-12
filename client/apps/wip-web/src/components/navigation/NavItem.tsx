import { NavLink, NavLinkProps } from "@mantine/core";
import {
  AnyRoute,
  Link,
  LinkProps,
  RegisteredRouter,
  RoutePaths,
} from "@tanstack/react-router";

export interface NavItemProps<
  TRouteTree extends AnyRoute = RegisteredRouter["routeTree"],
  TFrom extends RoutePaths<TRouteTree> | string = string,
  TTo extends string = "",
  TMaskFrom extends RoutePaths<TRouteTree> | string = TFrom,
  TMaskTo extends string = "",
> extends NavLinkProps {
  icon: NavLinkProps["leftSection"];
  to: LinkProps<TRouteTree, TFrom, TTo, TMaskFrom, TMaskTo>["to"];
}

export const NavItem = ({ icon, to, ...props }: NavItemProps) => {
  return (
    <NavLink
      className="w-auto rounded"
      classNames={{ label: "text-nowrap" }}
      {...props}
      component={Link}
      to={to}
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      activeProps={{ "data-active": true }}
      leftSection={icon}
    />
  );
};
