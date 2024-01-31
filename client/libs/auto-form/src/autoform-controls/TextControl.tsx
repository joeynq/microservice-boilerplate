import { TextInput, TextInputProps } from "@mantine/core";
import { IStringSchemaProperty } from "@shared/json-schema";
import { get, useFormContext } from "react-hook-form";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";
import { ReactNode } from "react";

export interface TextControlProps
  extends ControlProps<IStringSchemaProperty, TextInputProps> {}

export const TextControl = (props: TextControlProps): ReactNode => {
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
