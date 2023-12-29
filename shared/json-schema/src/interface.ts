import { JsonSchemaType } from "./enum";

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
  minimum?: number;
  maximum?: number;
  exclusiveMinimum?: number;
  exclusiveMaximum?: number;
  multipleOf?: number;
}

export interface IStringSchemaProperty extends IScalarSchemaProperty<string> {
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  format?: string;
}

export interface IBooleanSchemaProperty extends ISchemaProperty<boolean> {}

export interface IObjectSchemaProperty
  extends ISchemaProperty<ISchemaProperty> {
  properties: { [key: string]: ISchemaProperty };
  required?: string[];
  maxProperties?: number;
  minProperties?: number;
  dependencies?: { [key: string]: ISchemaProperty | string[] };
}

export interface IArraySchemaProperty
  extends ISchemaProperty<ISchemaProperty[]> {
  items: ISchemaProperty;
  minItems?: number;
  maxItems?: number;
  uniqueItems?: boolean;
  contains?: ISchemaProperty;
}
