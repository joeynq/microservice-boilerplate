import { Entity, ManyToOne, Property, type Ref } from "@mikro-orm/core";
import { Account } from "./Account";
import { CustomerSetting } from "./CustomerSetting";
import { Thing } from "@domain/shared";

@Entity()
export class ProfileProperty extends Thing {
  @ManyToOne(() => CustomerSetting, { nullable: true, ref: true })
  setting!: Ref<CustomerSetting>;

  @Property()
  value?: string;

  @ManyToOne(() => Account)
  account: Account;
}
