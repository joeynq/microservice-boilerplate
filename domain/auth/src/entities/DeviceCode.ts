import { Entity, OneToOne, Property } from "@mikro-orm/core";
import { Grantable } from "./Grantable";
import { TokenData } from "./TokenData";

@Entity({ discriminatorValue: "DeviceCode" })
export class DeviceCodeData extends TokenData {
  @Property()
  kind!: "DeviceCode";

  @Property()
  errorDescription?: string;

  @Property()
  params!: object;

  @Property()
  userCode!: string;

  @Property()
  deviceInfo!: object;

  @Property()
  inFlight!: boolean;

  @Property()
  error!: string;
}

@Entity()
export class DeviceCode extends Grantable {
  @OneToOne(() => DeviceCodeData)
  data!: DeviceCodeData;

  @Property({ nullable: true })
  userCode?: string;
}
