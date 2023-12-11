import { BaseEntity } from "@domain/shared";
import { Entity, Property } from "@mikro-orm/core";

@Entity()
export class Profile extends BaseEntity {
  @Property({ nullable: true, length: 255 })
  givenName?: string;

  @Property({ nullable: true, length: 255 })
  familyName?: string;

  @Property({ nullable: true, length: 255 })
  profilePicture?: string;

  @Property({ nullable: true, length: 5 })
  locale?: string;
}
