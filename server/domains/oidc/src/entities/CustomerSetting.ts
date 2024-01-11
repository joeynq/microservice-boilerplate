import { Thing } from "@domain/shared";
import { Entity, ManyToOne, Property, types, type Ref } from "@mikro-orm/core";
import { type JSONSchema6 } from "json-schema";
import { Customer } from "./Customer";

@Entity()
export class CustomerSetting extends Thing {
  @ManyToOne(() => Customer, { nullable: true, ref: true })
  customer!: Ref<Customer>;

  @Property()
  name!: string;

  @Property({ nullable: true })
  description?: string;

  @Property({ type: types.json })
  schema: JSONSchema6;
}
