import { Thing } from "@domain/shared";
import { Entity, ManyToOne, Property, type Ref } from "@mikro-orm/core";
import { Account } from "./Account";
import { Setting } from "./Setting";

@Entity()
export class ProfileProperty extends Thing {
  @ManyToOne(() => Setting, { ref: true })
  setting: Ref<Setting>;

  @Property()
  name: string;

  @Property()
  ref: string;

  @Property()
  value?: string;

  @ManyToOne(() => Account)
  account: Account;
}
