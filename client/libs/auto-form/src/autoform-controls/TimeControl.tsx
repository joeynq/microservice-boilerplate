import { TimeInput, TimeInputProps } from "@mantine/dates";
import { IStringSchemaProperty } from "@shared/json-schema";
import { useFormError } from "@ui/form-utils";
import { forwardRef } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface TimeControlProps
  extends ControlProps<IStringSchemaProperty, TimeInputProps> {}

export const TimeControl = forwardRef<HTMLInputElement, TimeControlProps>(
  (props: TimeControlProps, ref) => {
    const { control, formState } = useFormContext();
    const getError = useFormError(formState);

    return (
      <Controller
        control={control}
        name={props.name!}
        render={({ field }) => (
          <TimeInput
            {...controlProps(props, true)}
            {...field}
            ref={ref}
            error={props.name && getError(props.name)}
          />
        )}
      />
    );
  },
);
