import { JSONSchemaType } from "ajv";
import { ControlProps, NumberFormat, StringFormat } from "./types";

export const object = () => (schema: JSONSchemaType<object>) => {
  return schema.type === "object";
};

export const array = () => (schema: JSONSchemaType<Array<any>>) => {
  return schema.type === "array";
};

export const boolean = () => (schema: JSONSchemaType<boolean>) => {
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

export function controlProps<S, P>(
  props: ControlProps<S, P>,
  input: true,
): {
  label: string | undefined;
  description: string | undefined;
  withAsterisk: boolean;
} & Omit<ControlProps<S, P>, "schema" | "required">;
export function controlProps<S, P>(
  props: ControlProps<S, P>,
): {
  label: string | undefined;
  description: string | undefined;
} & Omit<ControlProps<S, P>, "schema" | "required">;
export function controlProps<S, P>(props: ControlProps<S, P>, input?: boolean) {
  const {
    schema: { title, description },
    required = false,
    ...other
  } = props;

  if (!input) {
    return {
      label: title,
      description,
      ...other,
    };
  }

  return {
    label: title,
    description,
    withAsterisk: required,
    ...other,
  };
}
