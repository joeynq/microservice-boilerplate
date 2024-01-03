import { Customer } from "@domain/oidc/entities";
import { wrap } from "@mikro-orm/core";
import { AutoMap, Resource } from "@module/infra";
import { Property } from "@tsed/schema";

const { MapTarget, MapValue } = AutoMap(Customer, {
  beforeMap: (source) => wrap(source).toJSON(),
});

@Resource("Customer")
@MapTarget()
export class CustomerDTO {
  @MapValue()
  @Property()
  id: string;
}
