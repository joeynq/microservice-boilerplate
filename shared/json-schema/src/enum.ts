export enum StringFormat {
  Date = "date",
  Time = "time",
  DateTime = "date-time",
  Email = "email",
  IdnEmail = "idn-email",
  Hostname = "hostname",
  IdnHostname = "idn-hostname",
  IPv4 = "ipv4",
  IPv6 = "ipv6",
  Uri = "uri",
  UriReference = "uri-reference",
  Iri = "iri",
  IriReference = "iri-reference",
  UriTemplate = "uri-template",
  JsonPointer = "json-pointer",
  RelativeJsonPointer = "relative-json-pointer",
  Regex = "regex",
  Duration = "duration",
}

export enum NumberFormat {
  Float = "float",
  Double = "double",
  Int32 = "int32",
  Int64 = "int64",
}

export enum JsonSchemaType {
  String = "string",
  Number = "number",
  Integer = "integer",
  Boolean = "boolean",
  Object = "object",
  Array = "array",
  Null = "null",
  Any = "any",
}
