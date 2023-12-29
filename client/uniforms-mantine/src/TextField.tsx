import { TextInput, TextInputProps } from "@mantine/core";
import { Ref } from "react";
import { FieldProps, connectField, filterDOMProps } from "uniforms";

export type TextFieldProps = FieldProps<
  string,
  TextInputProps,
  { inputRef?: Ref<HTMLInputElement> }
>;

function TextField({
  inputRef,
  label,
  onChange,
  type,
  value,
  ...props
}: TextFieldProps) {
  return (
    <TextInput
      label={label}
      onChange={(event) => onChange(event.target.value)}
      ref={inputRef}
      type={type}
      value={value ?? ""}
      {...filterDOMProps(props)}
    />
  );
}

export default connectField<TextFieldProps>(TextField, { kind: "leaf" });
