import { NumberInput, NumberInputProps } from "@mantine/core";
import { INumberSchemaProperty } from "@shared/json-schema";
import { useFormError } from "@ui/form-utils";
import { forwardRef } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface NumberControlProps
  extends ControlProps<INumberSchemaProperty, NumberInputProps> {}

export const NumberControl = forwardRef<HTMLInputElement, NumberControlProps>(
  (props: NumberControlProps, ref) => {
    const { control, formState } = useFormContext();
    const getError = useFormError(formState);

    return (
      <Controller
        control={control}
        name={props.name!}
        render={({ field }) => (
          <NumberInput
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
