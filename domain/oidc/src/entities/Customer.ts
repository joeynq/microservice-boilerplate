import { Thing } from "@domain/shared";
import { Collection, Entity, OneToMany, Property, Ref } from "@mikro-orm/core";
import { Client } from "./Client";
import { CustomerSetting } from "./CustomerSetting";

@Entity()
export class Customer extends Thing {
  @Property()
  name!: string;

  @OneToMany(() => Client, "customer", {
    orphanRemoval: true,
  })
  clients = new Collection<Client>(this);

  @OneToMany(() => CustomerSetting, "customer", {
    orphanRemoval: true,
  })
  profileTemplate = new Collection<CustomerSetting>(this);
}
