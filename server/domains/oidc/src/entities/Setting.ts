import { Thing } from "@domain/shared";
import { Entity, Property, types } from "@mikro-orm/core";
import { type JSONSchema6 } from "json-schema";

@Entity()
export class Setting extends Thing {
  @Property()
  name!: string;

  @Property({ nullable: true })
  description?: string;

  @Property({ type: types.json })
  schema: JSONSchema6;
}
