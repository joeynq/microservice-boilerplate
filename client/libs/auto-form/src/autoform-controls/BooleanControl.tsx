import { Input, Switch, SwitchProps } from "@mantine/core";
import { IBooleanSchemaProperty } from "@shared/json-schema";
import { useFormError } from "@ui/form-utils";
import { useFormContext } from "react-hook-form";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface BooleanControlProps
  extends ControlProps<IBooleanSchemaProperty, Omit<SwitchProps, "value">> {
  value?: boolean;
}

export const BooleanControl = (props: BooleanControlProps) => {
  const { label, withAsterisk, description, value, name, ...other } =
    controlProps(props, true);

  const { register, formState } = useFormContext();
  const getError = useFormError(formState);

  return (
    <Input.Wrapper
      label={label}
      withAsterisk={withAsterisk}
      error={name && getError(name)}
    >
      <Switch
        checked={value}
        label={description}
        {...other}
        {...register(name!)}
      />
    </Input.Wrapper>
  );
};
