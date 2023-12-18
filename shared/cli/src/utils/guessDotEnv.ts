import { existsSync } from "fs";
import { resolve } from "path";

export const guessDotEnv = (env?: string) => {
  const nodeEnv = process.env.NODE_ENV || "local";
  const envs = [
    env,
    ".env",
    ".env.local",
    ".env.development",
    ".env.test",
    `.env.${nodeEnv}`,
  ];
  for (const e of envs) {
    if (e && existsSync(resolve(process.cwd(), e))) {
      return e;
    }
  }
  throw new Error("Missing .env file");
};
