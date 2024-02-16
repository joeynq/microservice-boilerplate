import {
  IIntegerSchemaProperty,
  INumberSchemaProperty,
  ISchemaProperty,
  IStringSchemaProperty,
  IntegerFormat,
  NumberFormat,
  StringFormat,
} from "@shared/json-schema";
import { ControlProps } from "./types";

const isStringSchema = (
  schema: ISchemaProperty,
): schema is IStringSchemaProperty => {
  return schema.type === "string";
};

const isNumberSchema = (
  schema: ISchemaProperty,
): schema is INumberSchemaProperty => {
  return schema.type === "number";
};

export const isIntegerSchema = (
  schema: ISchemaProperty,
): schema is IIntegerSchemaProperty => {
  return schema.type === "integer";
};

export const object = () => (schema: ISchemaProperty) => {
  return schema.type === "object";
};

export const array = () => (schema: ISchemaProperty) => {
  return schema.type === "array";
};

export const boolean = () => (schema: ISchemaProperty) => {
  return schema.type === "boolean";
};

export const string = (format?: StringFormat) => {
  return (schema: ISchemaProperty) => {
    return isStringSchema(schema) && !(format && schema.format !== format);
  };
};

export const file = () => (schema: ISchemaProperty) => {
  return string(StringFormat.Binary)(schema);
};

export const number = (format?: NumberFormat) => {
  return (schema: ISchemaProperty) => {
    return isNumberSchema(schema) && !(format && schema.format !== format);
  };
};

export const integer = (format?: IntegerFormat) => {
  return (schema: ISchemaProperty) => {
    return isIntegerSchema(schema) && !(format && schema.format !== format);
  };
};

export function controlProps<SchemaType extends ISchemaProperty, P>(
  props: ControlProps<SchemaType, P>,
  input: true,
): {
  label: string | undefined;
  description: string | undefined;
  withAsterisk: boolean;
} & Omit<ControlProps<SchemaType, P>, "schema" | "required">;

export function controlProps<SchemaType extends ISchemaProperty, P>(
  props: ControlProps<SchemaType, P>,
): {
  label: string | undefined;
  description: string | undefined;
} & Omit<ControlProps<SchemaType, P>, "schema" | "required">;

export function controlProps<SchemaType extends ISchemaProperty, P>(
  props: ControlProps<SchemaType, P>,
  input?: boolean,
) {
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
