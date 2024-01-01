import { NumberInput, NumberInputProps } from "@mantine/core";
import { forwardRef } from "react";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface NumberControlProps
  extends ControlProps<number, NumberInputProps> {}

export const NumberControl = forwardRef<HTMLInputElement, NumberControlProps>(
  (props: NumberControlProps, ref) => {
    return <NumberInput ref={ref} {...controlProps(props)} />;
  },
);
