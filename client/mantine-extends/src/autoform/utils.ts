import { JSONSchemaType } from "ajv";
import { ControlProps, NumberFormat, StringFormat } from "./types";

export const object = () => (schema: JSONSchemaType<string>) => {
  return schema.type === "object";
};

export const array = () => (schema: JSONSchemaType<string>) => {
  return schema.type === "array";
};

export const boolean = () => (schema: JSONSchemaType<string>) => {
  return schema.type === "boolean";
};

export const file = () => (schema: JSONSchemaType<string>) => {
  if (schema.type !== "string") return false;
  return schema.format === "binary";
};

export const string = (format?: StringFormat) => {
  return (schema: JSONSchemaType<string>) => {
    if (schema.type !== "string") return false;
    return !(format && schema.format !== format);
  };
};

export const number = (format?: NumberFormat) => {
  return (schema: JSONSchemaType<number>) => {
    if (schema.type !== "number") return false;
    return !(format && schema.format !== format);
  };
};

export const integer = (format?: "byte" | "int32" | "int64") => {
  return (schema: JSONSchemaType<number>) => {
    if (schema.type !== "integer") return false;
    return !(format && schema.format !== format);
  };
};

export const controlProps = <S, P>(
  props: ControlProps<S, P>,
  type?: "input" | "checkbox",
) => {
  const {
    formContext,
    schema: { title, description },
    required = false,
    ...other
  } = props;
  return {
    label: title,
    description,
    withAsterisk: required,
    ...other,
    ...formContext.getInputProps(props.name, {
      type,
    }),
  };
};
