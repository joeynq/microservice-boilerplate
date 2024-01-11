import { Client, Customer } from "@domain/oidc/entities";
import { wrap } from "@mikro-orm/core";
import { AutoMap, AutoMapper, Resource } from "@module/infra";
import { CollectionOf, Groups, Property } from "@tsed/schema";
import { ClientDTO } from "./ClientDTO";

const { MapTarget, MapValue } = AutoMap(Customer, {
  beforeMap: (source) => wrap(source).toJSON(),
});

@Resource("Customer")
@MapTarget()
export class CustomerDTO {
  @MapValue()
  @Property()
  _id: string;

  @MapValue((source) => source.clients.length)
  @Property()
  @Groups("summary")
  client_count: number;

  @MapValue("dateCreate")
  created_at: Date;

  @MapValue("clients", {
    useMapper: new AutoMapper(Client, ClientDTO),
    type: ClientDTO,
    isArray: true,
  })
  @CollectionOf(ClientDTO)
  @Groups("details")
  clients: ClientDTO[];
}
