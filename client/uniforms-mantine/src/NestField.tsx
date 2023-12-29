import { Fieldset, FieldsetProps } from "@mantine/core";
import { FieldProps, connectField, filterDOMProps } from "uniforms";
import AutoField from "./AutoField";

export type NestFieldProps = FieldProps<
  object,
  FieldsetProps,
  { itemProps?: object }
>;

function NestField({
  children,
  fields,
  itemProps,
  label,
  ...props
}: NestFieldProps) {
  return (
    <Fieldset legend={label} {...filterDOMProps(props)}>
      {children ||
        fields.map((field) => (
          <AutoField key={field} name={field} {...itemProps} />
        ))}
    </Fieldset>
  );
}

export default connectField<NestFieldProps>(NestField);
