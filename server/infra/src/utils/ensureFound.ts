import { ensurePromise } from "@shared/utils/ensure";
import { NotFound } from "@tsed/exceptions";

export const ensureFound = <T>(
  value: Promise<T | null | undefined>,
  message: string,
) => {
  return ensurePromise(value, new NotFound(message));
};
