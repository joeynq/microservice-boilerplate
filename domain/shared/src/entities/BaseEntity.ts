import { Entity, PrimaryKey } from "@mikro-orm/core";
import { v4 } from "uuid";

@Entity({ abstract: true })
export abstract class BaseEntity {
  @PrimaryKey()
  _id: string = v4();
}
