import {
  ArraySchemaProperty,
  BooleanSchemaProperty,
  NumberSchemaProperty,
  ObjectSchemaProperty,
  StringSchemaProperty,
  Thing,
} from "@domain/shared";
import {
  Embedded,
  Entity,
  ManyToOne,
  Property,
  type Ref,
} from "@mikro-orm/core";
import { Customer } from "./Customer";

@Entity()
export class CustomerSetting extends Thing {
  @ManyToOne(() => Customer, { nullable: true, ref: true })
  customer!: Ref<Customer>;

  @Property()
  name!: string;

  @Property()
  description?: string;

  @Embedded(() => [
    StringSchemaProperty,
    NumberSchemaProperty,
    BooleanSchemaProperty,
    ObjectSchemaProperty,
    ArraySchemaProperty,
  ])
  schema?:
    | StringSchemaProperty
    | NumberSchemaProperty
    | BooleanSchemaProperty
    | ObjectSchemaProperty
    | ArraySchemaProperty;
}
