import { TextInput, TextInputProps } from "@mantine/core";
import { useFormContext, get } from "react-hook-form";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface TextControlProps
  extends ControlProps<string, TextInputProps> {}

export const TextControl = (props: TextControlProps) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  return (
    <TextInput
      {...controlProps(props, true)}
      {...register(props.name!)}
      error={get(errors, `${props.name!}.message`)}
    />
  );
};
