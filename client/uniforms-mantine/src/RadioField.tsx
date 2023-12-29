import { Group, Radio, RadioGroupProps } from "@mantine/core";
import { FieldProps, connectField, filterDOMProps } from "uniforms";
import type { Option } from "./types";

export type RadioFieldProps = FieldProps<
  string,
  RadioGroupProps,
  {
    options?: Option<string>[];
    checkboxes?: boolean;
  }
>;

function RadioField({
  options,
  disabled,
  id,
  label,
  name,
  onChange,
  readOnly,
  value,
  ...props
}: RadioFieldProps) {
  return (
    <Radio.Group
      name={name}
      label={label}
      onChange={(value) => !readOnly && onChange(value)}
      id={id}
      {...filterDOMProps(props)}
    >
      <Group>
        {options?.map((option) => (
          <Radio
            disabled={option.disabled || disabled}
            key={option.key ?? option.value}
            label={option.label ?? option.value}
          />
        ))}
      </Group>
    </Radio.Group>
  );
}

export default connectField<RadioFieldProps>(RadioField, { kind: "leaf" });
