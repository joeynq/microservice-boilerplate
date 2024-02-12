import { Box, Group } from "@mantine/core";

export interface FooterProps {}
export const Footer = (props: FooterProps) => {
  console.log(props);
  return (
    <Group component="footer" className="p-4">
      <Box className="text-xs text-slate-400">
        &copy; 2024 Joey Nguyen. All rights reserved. Under MIT license.
      </Box>
    </Group>
  );
};
