import { deepEqual } from "assert";

export abstract class ValueObject<T> {
  protected readonly _value: T;

  constructor(value: T) {
    this._value = value;
  }

  public get value(): T {
    return this._value;
  }

  public equals(valueObject?: ValueObject<T>): boolean {
    if (valueObject === null || valueObject === undefined) {
      return false;
    }

    if (!(valueObject instanceof this.constructor)) {
      return false;
    }

    try {
      deepEqual(this.value, valueObject.value);
      return true;
    } catch {
      return false;
    }
  }

  public toString(): string {
    return String(this.value);
  }
}
