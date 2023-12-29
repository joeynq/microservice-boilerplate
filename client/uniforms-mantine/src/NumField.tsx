import { NumberInput, NumberInputProps } from "@mantine/core";
import { FieldProps, connectField, filterDOMProps } from "uniforms";

export type NumFieldProps = FieldProps<
  number,
  NumberInputProps,
  { decimal?: boolean }
>;

function NumField({
  decimal,
  label,
  max,
  min,
  onChange,
  readOnly,
  step,
  ...props
}: NumFieldProps) {
  return (
    <NumberInput
      label={label}
      max={max ? Number(max) : undefined}
      min={min ? Number(min) : undefined}
      onChange={(val) => {
        onChange(Number(val));
      }}
      readOnly={readOnly}
      step={step ? Number(step) : decimal ? 0.01 : 1}
      {...filterDOMProps(props)}
    />
  );
}

export default connectField<NumFieldProps>(NumField, { kind: "leaf" });
