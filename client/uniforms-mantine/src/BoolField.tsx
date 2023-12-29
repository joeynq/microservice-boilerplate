import { Checkbox, CheckboxProps } from "@mantine/core";
import { FieldProps, connectField, filterDOMProps } from "uniforms";

export type BoolFieldProps = FieldProps<boolean, CheckboxProps>;

function BoolField({ label, onChange, value, ...props }: BoolFieldProps) {
  return (
    <Checkbox
      label={label}
      checked={!!value}
      onChange={() => !props.disabled && !props.readOnly && onChange(!value)}
      {...filterDOMProps(props)}
    />
  );
}

export default connectField<BoolFieldProps>(BoolField, { kind: "leaf" });
