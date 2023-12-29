import { List, ListProps } from "@mantine/core";
import { Children, cloneElement, isValidElement } from "react";
import { FieldProps, connectField, filterDOMProps } from "uniforms";
import ListAddField from "./ListAddField";
import ListItemField from "./ListItemField";

export type ListFieldProps = FieldProps<
  unknown[],
  ListProps,
  { itemProps?: object }
>;

function ListField({
  children = <ListItemField name="$" />,
  itemProps,
  label,
  value,
  ...props
}: ListFieldProps) {
  return (
    <List {...filterDOMProps(props)}>
      {label && (
        <List.Item>
          {label}
          <ListAddField name="$" />
        </List.Item>
      )}

      {value?.map((item, itemIndex) =>
        Children.map(children, (child, childIndex) =>
          isValidElement<{ name: string }>(child)
            ? cloneElement(child, {
                key: `${itemIndex}-${childIndex}`,
                name: child.props.name?.replace("$", "" + itemIndex),
                ...itemProps,
              })
            : child,
        ),
      )}
    </List>
  );
}

export default connectField<ListFieldProps>(ListField);
