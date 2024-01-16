import { AppShell, AppShellProps, NavLink, NavLinkProps } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { PropsWithChildren } from "react";

export type NavItem = NavLinkProps &
  (
    | {
        href: string;
      }
    | {
        onClick: () => void;
      }
  );

export interface NavSections {
  default: NavItem[];
  [key: string]: NavItem[];
}

export interface AppLayoutProps extends AppShellProps {
  navItems: NavSections;
  renderHeader?: (props: {
    opened: boolean;
    toggle: () => void;
  }) => JSX.Element;
  renderFooter?: () => JSX.Element;
}

export const AppLayout = ({
  children,
  navItems,
  renderHeader: Header,
  renderFooter: Footer,
  ...props
}: PropsWithChildren<AppLayoutProps>) => {
  const [opened, { toggle }] = useDisclosure();
  return (
    <AppShell
      padding="md"
      header={{ height: 60 }}
      classNames={{ header: "flex justify-between" }}
      navbar={{ width: 300, breakpoint: "sm", collapsed: { mobile: !opened } }}
      {...props}
    >
      {Header && (
        <AppShell.Header>
          <Header opened={opened} toggle={toggle} />
        </AppShell.Header>
      )}

      <AppShell.Navbar>
        {Object.entries(navItems).map(([section, links]) => (
          <AppShell.Section key={section}>
            {links.map((link, index) => (
              <NavLink key={index} {...link} />
            ))}
          </AppShell.Section>
        ))}
      </AppShell.Navbar>
      <AppShell.Main>{children}</AppShell.Main>
      {Footer && (
        <AppShell.Footer>
          <Footer />
        </AppShell.Footer>
      )}
    </AppShell>
  );
};
