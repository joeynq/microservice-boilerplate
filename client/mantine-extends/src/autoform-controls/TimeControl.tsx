import { TimeInput, TimeInputProps } from "@mantine/dates";
import { forwardRef } from "react";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface TimeControlProps
  extends ControlProps<string, TimeInputProps> {}

export const TimeControl = forwardRef<HTMLInputElement, TimeControlProps>(
  (props: TimeControlProps, ref) => {
    return <TimeInput ref={ref} {...controlProps(props)} />;
  },
);
