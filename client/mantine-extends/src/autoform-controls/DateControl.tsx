import { DateInput, DateInputProps } from "@mantine/dates";
import { forwardRef } from "react";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface DateControlProps
  extends ControlProps<string, DateInputProps> {}

export const DateControl = forwardRef<HTMLInputElement, DateControlProps>(
  (props: DateControlProps, ref) => {
    return <DateInput ref={ref} {...controlProps(props)} />;
  },
);
