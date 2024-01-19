import {
  IntegerFormat,
  JsonSchemaType,
  NumberFormat,
  StringFormat,
} from "./enum";

export interface ISchemaProperty<T = any> {
  type: JsonSchemaType;
  title?: string;
  description?: string;
  default?: T;
  examples?: T[];
}

export interface IScalarSchemaProperty<T = any> extends ISchemaProperty<T> {
  enum?: T[];
  const?: T;
}

export interface INumberSchemaProperty extends IScalarSchemaProperty<number> {
  type: "number";
  format?: NumberFormat;
  minimum?: number;
  maximum?: number;
  exclusiveMinimum?: number;
  exclusiveMaximum?: number;
  multipleOf?: number;
}

export interface IIntegerSchemaProperty extends IScalarSchemaProperty<number> {
  type: "integer";
  format?: IntegerFormat;
  minimum?: number;
  maximum?: number;
  exclusiveMinimum?: number;
  exclusiveMaximum?: number;
  multipleOf?: number;
}

export interface IStringSchemaProperty extends IScalarSchemaProperty<string> {
  type: "string";
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  format?: StringFormat;
}

export interface IBooleanSchemaProperty extends IScalarSchemaProperty<boolean> {
  type: "boolean";
}

export interface IObjectSchemaProperty
  extends ISchemaProperty<ISchemaProperty> {
  type: "object";
  properties: { [key: string]: ISchemaProperty };
  required?: string[];
  maxProperties?: number;
  minProperties?: number;
  dependencies?: { [key: string]: ISchemaProperty | string[] };
}

export interface IArraySchemaProperty
  extends ISchemaProperty<ISchemaProperty[]> {
  type: "array";
  items: ISchemaProperty;
  minItems?: number;
  maxItems?: number;
  uniqueItems?: boolean;
  contains?: ISchemaProperty;
}
