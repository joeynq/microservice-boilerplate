import { Button, ButtonProps } from "@mantine/core";
import { Ref } from "react";
import { Override, filterDOMProps, useForm } from "uniforms";

export type SubmitFieldProps = Override<
  ButtonProps,
  { inputRef?: Ref<HTMLButtonElement>; value?: string }
>;

export default function SubmitField({
  disabled,
  inputRef,
  value,
  ...props
}: SubmitFieldProps) {
  const { error, state } = useForm();

  return (
    <Button
      disabled={disabled === undefined ? !!(error || state.disabled) : disabled}
      ref={inputRef}
      type="submit"
      {...filterDOMProps(props)}
    >
      {value}
    </Button>
  );
}
