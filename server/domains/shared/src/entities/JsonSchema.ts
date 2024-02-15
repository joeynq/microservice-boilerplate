import { Embeddable, Embedded, Enum, Property } from "@mikro-orm/core";
import {
  IArraySchemaProperty,
  IBooleanSchemaProperty,
  INumberSchemaProperty,
  IObjectSchemaProperty,
  ISchemaProperty,
  IStringSchemaProperty,
  JsonSchemaType,
  StringFormat,
} from "@shared/json-schema";

export type EnumValue<T> = T[keyof T];

@Embeddable({
  abstract: true,
  discriminatorColumn: "type",
  discriminatorMap: {
    [JsonSchemaType.Number]: "NumberSchemaProperty",
    [JsonSchemaType.Integer]: "NumberSchemaProperty",
    [JsonSchemaType.Boolean]: "BooleanSchemaProperty",
    [JsonSchemaType.Object]: "ObjectSchemaProperty",
    [JsonSchemaType.Array]: "ArraySchemaProperty",
  },
})
export abstract class SchemaProperty implements ISchemaProperty {
  @Property()
  $id: string;

  @Enum({ items: () => JsonSchemaType })
  type: EnumValue<JsonSchemaType>;

  @Property({ nullable: true })
  title?: string;

  @Property({ nullable: true })
  description?: string;

  @Property({ nullable: true })
  default?: any;

  @Property({ nullable: true })
  examples?: any[];
}

@Embeddable({ discriminatorValue: JsonSchemaType.String })
export class StringSchemaProperty
  extends SchemaProperty
  implements IStringSchemaProperty
{
  @Enum({ items: () => JsonSchemaType })
  type: JsonSchemaType.String;

  @Property({ nullable: true })
  minLength?: number;

  @Property({ nullable: true })
  maxLength?: number;

  @Property({ nullable: true })
  pattern?: string;

  @Enum({ items: () => StringFormat, nullable: true })
  format?: StringFormat;

  @Property({ nullable: true })
  enum?: string[];

  @Property({ nullable: true })
  const?: string;
}

@Embeddable({ discriminatorValue: JsonSchemaType.Number })
export class NumberSchemaProperty
  extends SchemaProperty
  implements INumberSchemaProperty
{
  @Enum({ items: () => JsonSchemaType })
  type: JsonSchemaType.Number;

  @Property({ nullable: true })
  minimum?: number;

  @Property({ nullable: true })
  maximum?: number;

  @Property({ nullable: true })
  exclusiveMinimum?: number;

  @Property({ nullable: true })
  exclusiveMaximum?: number;

  @Property({ nullable: true })
  multipleOf?: number;

  @Property({ nullable: true })
  enum?: number[];

  @Property({ nullable: true })
  const?: number;
}

@Embeddable({ discriminatorValue: JsonSchemaType.Boolean })
export class BooleanSchemaProperty
  extends SchemaProperty
  implements IBooleanSchemaProperty
{
  @Enum({ items: () => JsonSchemaType })
  type: JsonSchemaType.Boolean;

  @Property({ nullable: true })
  const?: boolean;
}

@Embeddable({ discriminatorValue: JsonSchemaType.Object })
export class ObjectSchemaProperty
  extends SchemaProperty
  implements IObjectSchemaProperty
{
  @Enum({ items: () => JsonSchemaType })
  type: JsonSchemaType.Object;

  @Embedded(() => SchemaProperty, { object: true })
  properties: { [key: string]: SchemaProperty };

  @Property({ nullable: true })
  required?: string[];

  @Property({ nullable: true })
  additionalProperties?: boolean;

  @Property({ nullable: true })
  maxProperties?: number;

  @Property({ nullable: true })
  minProperties?: number;

  @Property({ nullable: true })
  dependencies?: { [key: string]: SchemaProperty | string[] };

  @Property({ nullable: true })
  enum?: object[];

  @Property({ nullable: true })
  const?: object;
}

@Embeddable({ discriminatorValue: JsonSchemaType.Array })
export class ArraySchemaProperty
  extends SchemaProperty
  implements IArraySchemaProperty
{
  @Enum({ items: () => JsonSchemaType })
  type: JsonSchemaType.Array;

  @Embedded(() => SchemaProperty)
  items: SchemaProperty;

  @Property({ nullable: true })
  minItems?: number;

  @Property({ nullable: true })
  maxItems?: number;

  @Property({ nullable: true })
  uniqueItems?: boolean;

  @Property({ nullable: true })
  contains?: SchemaProperty;

  @Property({ nullable: true })
  enum?: object[];

  @Property({ nullable: true })
  const?: object;
}
