import { TextInput, TextInputProps } from "@mantine/core";
import { forwardRef } from "react";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface TextControlProps
  extends ControlProps<string, TextInputProps> {}

export const TextControl = forwardRef<HTMLInputElement, TextControlProps>(
  (props: TextControlProps, ref) => {
    return <TextInput ref={ref} {...controlProps(props)} />;
  },
);
