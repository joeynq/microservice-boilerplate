import { DateTimePicker, DateTimePickerProps } from "@mantine/dates";
import { IStringSchemaProperty } from "@shared/json-schema";
import { useFormError } from "@ui/form-utils";
import { forwardRef } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface DateTimeControlProps
  extends ControlProps<IStringSchemaProperty, DateTimePickerProps> {}

export const DateTimeControl = forwardRef<
  HTMLButtonElement,
  DateTimeControlProps
>((props: DateTimeControlProps, ref) => {
  const { control, formState } = useFormContext();
  const getError = useFormError(formState);

  return (
    <Controller
      control={control}
      name={props.name!}
      render={({ field }) => (
        <DateTimePicker
          {...controlProps(props, true)}
          {...field}
          ref={ref}
          error={props.name && getError(props.name)}
        />
      )}
    />
  );
});
