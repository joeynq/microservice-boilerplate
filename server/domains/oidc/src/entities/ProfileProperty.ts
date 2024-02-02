import { Thing } from "@domain/shared";
import { Entity, ManyToOne, Property, type Ref } from "@mikro-orm/core";
import { Account } from "./Account";
import { CustomerSetting } from ".";

@Entity()
export class ProfileProperty extends Thing {
  @ManyToOne(() => CustomerSetting, { ref: true })
  customerSetting: Ref<CustomerSetting>;

  @Property()
  name: string;

  @Property()
  ref: string;

  @Property()
  value?: string;

  @ManyToOne(() => Account)
  account: Account;
}
