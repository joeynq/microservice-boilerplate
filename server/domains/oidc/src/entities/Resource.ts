import { Thing } from "@domain/shared";
import { Entity, ManyToOne, Property, type Ref } from "@mikro-orm/core";
import { Customer } from "./Customer";

@Entity()
export class Resource extends Thing {
  @Property()
  identifier: string;

  @Property()
  name!: string;

  @Property()
  displayName!: string;

  @Property({ nullable: true })
  description?: string;

  @Property()
  secret!: string;

  @Property({ default: ["*"] })
  scopes?: string[] = [];

  @Property({ default: ["*"] })
  targetAudiences?: string[] = [];

  @ManyToOne(() => Customer, { ref: true })
  customer!: Ref<Customer>;
}
