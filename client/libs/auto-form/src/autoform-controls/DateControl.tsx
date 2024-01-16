import { DateInput, DateInputProps } from "@mantine/dates";
import { forwardRef } from "react";
import { Controller, get, useFormContext } from "react-hook-form";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";
export interface DateControlProps
  extends ControlProps<string, DateInputProps> {}

export const DateControl = forwardRef<HTMLInputElement, DateControlProps>(
  (props: DateControlProps, ref) => {
    const {
      control,
      formState: { errors },
    } = useFormContext();
    return (
      <Controller
        control={control}
        name={props.name!}
        render={({ field }) => (
          <DateInput
            {...controlProps(props, true)}
            {...field}
            ref={ref}
            error={get(errors, `${name}.message`)}
          />
        )}
      />
    );
  },
);
