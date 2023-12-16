/* eslint-disable @typescript-eslint/ban-ts-comment */
export type CamelToSnakeCase<S extends string> =
  S extends `${infer T}${infer U}`
    ? `${T extends Capitalize<T>
        ? "_"
        : ""}${Lowercase<T>}${CamelToSnakeCase<U>}`
    : S;

// object keys to snake case, recursively
export type SnakeCaseKeys<T> = {
  [K in keyof T as CamelToSnakeCase<K & string>]: T[K] extends object
    ? SnakeCaseKeys<T[K]>
    : T[K];
};

export const camelToSnakeCase = (str: string): string => {
  return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
};

export const convertToSnakeCase = <T extends object>(
  obj: T,
): SnakeCaseKeys<T> => {
  const snakeCaseObj = {} as SnakeCaseKeys<T>;
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "object" && value !== null) {
      // @ts-ignore
      snakeCaseObj[camelToSnakeCase(key)] = convertToSnakeCase(value);
    } else {
      // @ts-ignore
      snakeCaseObj[camelToSnakeCase(key)] = value;
    }
  }
  return snakeCaseObj;
};

export type SnakeToCamelCase<S extends string> =
  S extends `${infer T}_${infer U}`
    ? `${T}${Capitalize<SnakeToCamelCase<U>>}`
    : S;

// object keys to camel case, recursively, allow for _id and value undefined
export type CamelCaseKeys<T> = {
  [K in keyof T as SnakeToCamelCase<K & string>]: T[K] extends object
    ? CamelCaseKeys<T[K]>
    : T[K];
};

export const snakeToCamelCase = (str: string): string => {
  return str.replace(/(_\w)/g, (letter) => (letter[1] || "").toUpperCase());
};

export const convertToCamelCase = <T extends object>(
  obj: T,
): CamelCaseKeys<T> => {
  const camelCaseObj = {} as CamelCaseKeys<T>;
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === "object" && value !== null) {
      // @ts-ignore
      camelCaseObj[snakeToCamelCase(key)] = convertToCamelCase(value);
    } else {
      // @ts-ignore
      camelCaseObj[snakeToCamelCase(key)] = value;
    }
  }
  return camelCaseObj;
};

declare global {
  interface String {
    toSnakeCase(): string;
    toCamelCase(): string;
  }
}
