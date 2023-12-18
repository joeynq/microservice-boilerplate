import { Thing } from "@domain/shared";
import { Collection, Entity, OneToMany, Property } from "@mikro-orm/core";
import { Client } from "./Client";

@Entity()
export class Customer extends Thing {
  @Property()
  name!: string;

  @OneToMany(() => Client, "customer", {
    orphanRemoval: true,
  })
  clients = new Collection<Client>(this);
}
