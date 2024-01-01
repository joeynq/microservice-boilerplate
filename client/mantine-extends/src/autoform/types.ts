import { UseFormReturnType } from "@mantine/form";
import { JSONSchemaType } from "ajv";
import { ReactNode } from "react";

export type CommonKeywords = {
  title?: string;
  description?: string;
};

export type ControlProps<SchemaType, Props> = Props & {
  schema: JSONSchemaType<SchemaType>;
  required?: boolean;
  name: string;
  formContext: UseFormReturnType<any>;
};

export interface ControlsMapper {
  match: <S>(schema: JSONSchemaType<S>) => boolean;
  component: <S, Props>(props: ControlProps<S, Props>) => ReactNode;
}

export type StringFormat =
  | "date"
  | "time"
  | "date-time"
  | "duration"
  | "uri"
  | "uri-reference"
  | "uri-template"
  | "url"
  | "email"
  | "hostname"
  | "ipv4"
  | "ipv6"
  | "regex"
  | "uuid"
  | "json-pointer"
  | "json-pointer-uri-fragment"
  | "relative-json-pointer"
  | "binary"
  | "password";

export type NumberFormat = "byte" | "int32" | "int64" | "float" | "double";
