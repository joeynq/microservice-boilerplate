import { Embeddable, Property } from "@mikro-orm/core";

@Embeddable()
export class PhoneNumber {
  @Property({ length: 16 })
  phoneNumber: string;

  @Property({ length: 2 })
  countryCode: string;

  @Property({ default: false })
  verified?: boolean = false;
}
