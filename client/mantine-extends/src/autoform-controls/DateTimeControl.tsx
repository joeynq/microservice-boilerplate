import { DateTimePicker, DateTimePickerProps } from "@mantine/dates";
import { forwardRef } from "react";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface DateTimeControlProps
  extends ControlProps<string, DateTimePickerProps> {}

export const DateTimeControl = forwardRef<
  HTMLButtonElement,
  DateTimeControlProps
>((props: DateTimeControlProps, ref) => {
  return <DateTimePicker ref={ref} {...controlProps(props)} />;
});
