import { AppShell, AppShellProps, NavLinkProps } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { Fragment, PropsWithChildren, ReactElement } from "react";

export interface NavSections {
  default: { [key: string]: ReactElement<NavLinkProps> };
  [key: string]: { [key: string]: ReactElement<NavLinkProps> };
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
            {Object.keys(links).map((key) => {
              return <Fragment key={key}>{links[key]}</Fragment>;
            })}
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
