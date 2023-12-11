import { Thing } from "@domain/shared";
import { Collection, Entity, OneToMany, Property } from "@mikro-orm/core";
import { ClientMetadata } from "./ClientMetadata";

@Entity()
export class Customer extends Thing {
  @Property()
  name!: string;

  @OneToMany(() => ClientMetadata, "customer", {
    orphanRemoval: true,
  })
  clients = new Collection<ClientMetadata>(this);
}
