import { AssertionError } from "assert";

type Assert = (condition: unknown, message?: string) => asserts condition;

export const ensure: Assert = (
  condition: unknown,
  message?: string,
): asserts condition => {
  if (!condition) {
    throw new AssertionError({ message: message || "Condition is not truthy" });
  }
};

export const ensurePromise = async <T>(
  value: Promise<T>,
  message: string,
): Promise<T> => {
  const result = await value;
  ensure(result, message);
  return result;
};
