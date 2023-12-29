import { ActionIcon, ActionIconProps } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import cloneDeep from "lodash/cloneDeep";
import React from "react";
import {
  FieldProps,
  connectField,
  filterDOMProps,
  joinName,
  useField,
} from "uniforms";

export type ListAddFieldProps = FieldProps<unknown, ActionIconProps>;

function ListAddField({
  disabled,
  name,
  readOnly,
  value,
  ...props
}: ListAddFieldProps) {
  const nameParts = joinName(null, name);
  const parentName = joinName(nameParts.slice(0, -1));
  const parent = useField<{ maxCount?: number }, unknown[]>(
    parentName,
    {},
    { absoluteName: true },
  )[0];

  const limitNotReached =
    !disabled && !(parent.maxCount! <= parent.value!.length);

  function onAction(event: React.KeyboardEvent | React.MouseEvent) {
    if (
      limitNotReached &&
      !readOnly &&
      (!("key" in event) || event.key === "Enter")
    ) {
      parent.onChange(parent.value!.concat([cloneDeep(value)]));
    }
  }

  return (
    <ActionIcon
      onClick={onAction}
      onKeyDown={onAction}
      tabIndex={0}
      {...filterDOMProps(props)}
    >
      <IconPlus />
    </ActionIcon>
  );
}

export default connectField<ListAddFieldProps>(ListAddField, {
  initialValue: false,
  kind: "leaf",
});
