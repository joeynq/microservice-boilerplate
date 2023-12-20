import { Entity, ManyToOne, Property, type Ref } from "@mikro-orm/core";
import { Data } from "./Data";
import { Account } from "./Account";

@Entity()
export class SessionData extends Data {
  @Property()
  kind!: "Session";

  @Property()
  uid!: string;

  @ManyToOne(() => Account, { ref: true })
  account!: Ref<Account>;

  @Property({ nullable: true })
  authorizations?: object;

  @Property()
  loginTs!: number;

  @Property()
  acr?: string;

  @Property()
  amr!: string[];

  @Property()
  transient?: boolean;

  @Property()
  state?: string;
}
