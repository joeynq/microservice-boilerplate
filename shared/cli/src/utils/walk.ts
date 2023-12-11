import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

export function walk(dir: string, includes?: RegExp[]) {
  let results: string[] = [];
  const list = readdirSync(dir);
  list.forEach((file) => {
    file = join(dir, file);
    if (includes && !includes.some((include) => file.match(include))) {
      return;
    }
    const stat = statSync(file);
    if (stat && stat.isDirectory()) {
      /* Recurse into a subdirectory */
      results = results.concat(walk(file));
    } else {
      /* Is a file */
      results.push(file);
    }
  });
  return results;
}
