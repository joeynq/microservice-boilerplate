import { ActionIcon, ActionIconProps } from "@mantine/core";
import { IconMinus } from "@tabler/icons-react";
import React from "react";
import {
  FieldProps,
  connectField,
  filterDOMProps,
  joinName,
  useField,
} from "uniforms";

export type ListDelFieldProps = FieldProps<unknown, ActionIconProps>;

function ListDelField({ disabled, name, readOnly, ...props }: ListDelFieldProps) {
  const nameParts = joinName(null, name);
  const nameIndex = +nameParts[nameParts.length - 1]!;
  const parentName = joinName(nameParts.slice(0, -1));
  const parent = useField<{ minCount?: number }, unknown[]>(
    parentName,
    {},
    { absoluteName: true },
  )[0];

  disabled ||= readOnly || parent.minCount! >= parent.value!.length;
  function onAction(
    event:
      | React.KeyboardEvent<HTMLSpanElement>
      | React.MouseEvent<HTMLSpanElement, MouseEvent>,
  ) {
    if (!disabled && (!("key" in event) || event.key === "Enter")) {
      const value = parent.value!.slice();
      value.splice(nameIndex, 1);
      parent.onChange(value);
    }
  }

  return (
    <ActionIcon
      onClick={onAction}
      onKeyDown={onAction}
      tabIndex={0}
      {...filterDOMProps(props)}
    >
      <IconMinus />
    </ActionIcon>
  );
}

export default connectField<ListDelFieldProps>(ListDelField, {
  initialValue: false,
  kind: "leaf",
});
