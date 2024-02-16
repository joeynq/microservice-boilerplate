import { Thing } from "@domain/shared";
import {
  Collection,
  Embedded,
  Entity,
  OneToMany,
  Property,
} from "@mikro-orm/core";
import { PhoneNumber } from "./PhoneNumber";
import { ProfileProperty } from "./ProfileProperty";

@Entity()
export class Account extends Thing {
  @Property()
  password!: string;

  @Property({ unique: true })
  primaryEmail!: string;

  @Property({ default: false })
  emailVerified?: boolean = false;

  @Embedded(() => PhoneNumber, { nullable: true })
  phoneNumber?: PhoneNumber;

  @OneToMany(() => ProfileProperty, "account")
  profile = new Collection<ProfileProperty>(this);
}
