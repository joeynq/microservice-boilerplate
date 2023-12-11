import { Entity, Property } from "@mikro-orm/core";
import { BaseEntity } from "./BaseEntity";

@Entity({ abstract: true })
export abstract class Thing extends BaseEntity {
  @Property({ nullable: true })
  createdBy!: string;

  @Property({ nullable: true })
  updatedBy?: string;

  @Property({ default: false })
  isDeleted?: boolean = false;

  @Property({ onCreate: () => new Date() })
  dateCreate?: Date = new Date();

  @Property({ nullable: true, onUpdate: () => new Date() })
  dateUpdate?: Date;
}
