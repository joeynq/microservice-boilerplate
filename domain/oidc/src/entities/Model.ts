import { Thing } from "@domain/shared";
import { Entity, Property } from "@mikro-orm/core";

@Entity({ abstract: true })
export abstract class Model extends Thing {
  @Property({ type: "jsonb", nullable: true })
  abstract data?: object;

  @Property({ nullable: true })
  expiresAt?: Date;

  @Property({ nullable: true })
  consumedAt?: Date;
}
