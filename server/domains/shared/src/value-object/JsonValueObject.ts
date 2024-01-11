import { toPlainObject } from "@shared/utils/object";
import { ValueObject } from "./ValueObject";

export abstract class JsonValueObject<T extends object> extends ValueObject<T> {
  toPlainObject() {
    return toPlainObject(this.value);
  }
}
