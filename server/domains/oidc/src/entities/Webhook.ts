import { Embeddable, Property } from "@mikro-orm/core";

@Embeddable()
export class Webhook {
  @Property({ nullable: true })
  account?: string;
}
