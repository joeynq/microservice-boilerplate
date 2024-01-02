import { Entity, PrimaryKey, wrap } from "@mikro-orm/core";
import { v4 } from "uuid";

@Entity({ abstract: true })
export abstract class BaseEntity {
  @PrimaryKey()
  _id: string = v4();

  toJSON(
    strict = true,
    strip = ["id", "email"],
    ...args: any[]
  ): { [p: string]: any } {
    const o = wrap(this, true).toObject(...args); // do not forget to pass rest params here

    if (strict) {
      strip.forEach((k) => delete o[k]);
    }

    return o;
  }
}
