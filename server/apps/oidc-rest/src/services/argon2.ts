import { ensurePromise } from "@shared/utils";
import { registerProvider } from "@tsed/di";
import * as argon2 from "argon2";

export const Argon2 = Symbol.for("ARGON2");

registerProvider({
  provide: Argon2,
  useValue: () => {
    return {
      hash: argon2.hash,
      verify: async (
        hash: string,
        plain: string | Buffer,
        options?: argon2.Options | undefined,
      ) => {
        await ensurePromise(argon2.verify(hash, plain, options));
        return true;
      },
    };
  },
});

export type Argon2 = {
  hash: typeof argon2.hash;
  verify: typeof argon2.verify;
};
