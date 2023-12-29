import { List } from "@mantine/core";
import { ReactNode } from "react";
import { connectField } from "uniforms";
import AutoField from "./AutoField";
import ListDelField from "./ListDelField";

export type ListItemFieldProps = { children?: ReactNode; value?: unknown };

function ListItemField({
  children = <AutoField label={null} name="" />,
}: ListItemFieldProps) {
  return (
    <List.Item>
      <ListDelField name="" />
      {children}
    </List.Item>
  );
}

export default connectField<ListItemFieldProps>(ListItemField, {
  initialValue: false,
});
