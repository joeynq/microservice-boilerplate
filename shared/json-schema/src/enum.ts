export type StringFormat =
  | "date"
  | "time"
  | "date-time"
  | "duration"
  | "regex"
  | "email"
  | "idn-email"
  | "hostname"
  | "idn-hostname"
  | "ipv4"
  | "ipv6"
  | "uri"
  | "uri-reference"
  | "iri"
  | "iri-reference"
  | "uri-template"
  | "json-pointer"
  | "relative-json-pointer"
  | "password"
  | "binary";

export type NumberFormat = "float" | "double" | IntegerFormat;

export type IntegerFormat = "int32" | "int64";

export type JsonSchemaType =
  | "string"
  | "number"
  | "integer"
  | "boolean"
  | "object"
  | "array"
  | "null"
  | "any";
