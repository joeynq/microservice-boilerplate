import { Input, Switch, SwitchProps } from "@mantine/core";
import { forwardRef } from "react";
import { ControlProps } from "../autoform/types";
import { controlProps } from "../autoform/utils";

export interface BooleanControlProps
  extends ControlProps<boolean, Omit<SwitchProps, "value">> {
  value?: boolean;
}

export const BooleanControl = forwardRef<HTMLInputElement, BooleanControlProps>(
  (props: BooleanControlProps, ref) => {
    const { label, withAsterisk, description, value, ...other } = controlProps(
      props,
      "checkbox",
    );
    return (
      <Input.Wrapper label={label} withAsterisk={withAsterisk}>
        <Switch checked={value} ref={ref} label={description} {...other} />
      </Input.Wrapper>
    );
  },
);
