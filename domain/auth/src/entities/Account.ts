import { Entity, ManyToOne, OneToOne, Property } from "@mikro-orm/core";
import { Thing } from "@domain/shared";
import { Profile } from "./Profile";
import { Customer } from ".";

@Entity()
export class Account extends Thing {
  @Property()
  password!: string;

  @Property({ unique: true })
  primaryEmail!: string;

  @ManyToOne(() => Customer)
  customer!: Customer;

  @Property({ default: false })
  emailVerified?: boolean = false;

  @Property({ nullable: true, length: 16 })
  phoneNumber?: string;

  @Property({ default: false })
  phoneNumberVerified?: boolean = false;

  @Property({ nullable: true, length: 2 })
  countryCode?: string;

  @OneToOne(() => Profile)
  profile!: Profile;
}
