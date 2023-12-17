import { ensure } from "./ensure";

export const hasOwn = (object: object, key: string) => {
  return object != null && Object.hasOwnProperty.call(object, key);
};

type NestedKeyOf<ObjectType> = {
  [Key in keyof ObjectType & (string | number)]: ObjectType[Key] extends object
    ? `${Key}` | `${Key}.${NestedKeyOf<ObjectType[Key]>}`
    : `${Key}`;
}[keyof ObjectType & (string | number)];

type GetIndexedField<T, K> = K extends keyof T
  ? T[K]
  : K extends `${number}`
    ? "0" extends keyof T
      ? undefined
      : number extends keyof T
        ? T[number]
        : undefined
    : undefined;
type FieldWithPossiblyUndefined<T, Key> =
  | GetFieldType<Exclude<T, undefined>, Key>
  | Extract<T, undefined>;
type IndexedFieldWithPossiblyUndefined<T, Key> =
  | GetIndexedField<Exclude<T, undefined>, Key>
  | Extract<T, undefined>;
export type GetFieldType<T, P> = P extends `${infer Left}.${infer Right}`
  ? Left extends keyof T
    ? FieldWithPossiblyUndefined<T[Left], Right>
    : Left extends `${infer FieldKey}[${infer IndexKey}]`
      ? FieldKey extends keyof T
        ? FieldWithPossiblyUndefined<
            IndexedFieldWithPossiblyUndefined<T[FieldKey], IndexKey>,
            Right
          >
        : undefined
      : undefined
  : P extends keyof T
    ? T[P]
    : P extends `${infer FieldKey}[${infer IndexKey}]`
      ? FieldKey extends keyof T
        ? IndexedFieldWithPossiblyUndefined<T[FieldKey], IndexKey>
        : undefined
      : undefined;

export function getVal<T extends object, P extends NestedKeyOf<T>>(
  obj: T,
  key: P,
): GetFieldType<T, P> | undefined;
export function getVal<
  T extends object,
  P extends NestedKeyOf<T>,
  D = GetFieldType<T, P>,
>(obj: T, key: P, defaultValue: D): GetFieldType<T, P> | D;
export function getVal<
  T extends object,
  P extends NestedKeyOf<T>,
  D = GetFieldType<T, P> | undefined,
>(
  obj: T,
  key: P,
  defaultValue?: D | undefined,
): GetFieldType<T, P> | D | undefined {
  const keys = key.split(".");
  const val = keys.reduce<GetFieldType<T, P>>(
    (acc, key) => (acc as never)?.[key as keyof object],
    obj as never,
  );
  return val === undefined ? defaultValue : val;
}

export const setVal = <
  T extends object,
  P extends NestedKeyOf<T>,
  V extends GetFieldType<T, P>,
>(
  obj: T,
  key: P,
  value: V,
): T => {
  const keys = key.split(".");
  const target = keys.reduce<object>(
    (acc, key) => acc?.[key as keyof object],
    obj as object,
  );
  ensure(target, `Invalid key: ${key}`);
  const lastKey = keys.pop();
  ensure(lastKey, `Invalid key: ${lastKey}`);
  target[lastKey] = value;
  return obj;
};

export const isObject = (value: unknown): value is object => {
  return Object(value) !== value;
};

export const flatten = (obj: unknown) => {
  const result: object = {};
  const recurse = (cur: unknown, prop: string) => {
    if (!isObject(cur) || Array.isArray(cur)) {
      result[prop] = cur;
    } else if (cur instanceof Blob) {
      result[prop] = cur;
    } else {
      let isEmpty = true;
      for (const p in cur) {
        isEmpty = false;
        recurse(cur[p], prop ? prop + "." + p : p);
      }
      if (isEmpty && prop) {
        result[prop] = {};
      }
    }
  };
  recurse(obj, "");
  return result;
};

export type AnyClass<T = unknown> = new (...args: unknown[]) => T;

export const arrayToRecord = <T extends AnyClass>(arr: T[]) => {
  return arr.reduce(
    (acc, curr) => {
      const prop = curr.name;
      acc[String(prop)] = curr;
      return acc;
    },
    {} as Record<string, AnyClass>,
  );
};
