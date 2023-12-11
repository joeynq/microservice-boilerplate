/* eslint-disable import/order */
import archiver from "archiver";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { Writable } from "node:stream";

// walk directory recursively, return all files, follow symlink
function walk(dir: string, includes?: RegExp[]) {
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

// return zip file as buffer
export const zip = async (
  folder: string,
  path: string,
  includes?: RegExp[],
) => {
  return new Promise<Uint8Array>((resolve, reject) => {
    const buffs: Uint8Array[] = [];
    const converter = new Writable();

    converter._write = (chunk, _, cb) => {
      buffs.push(chunk);
      process.nextTick(cb);
    };

    converter.on("finish", () => {
      resolve(Buffer.concat(buffs));
    });

    const archive = archiver("zip", {
      zlib: { level: 9 },
    });

    archive.on("error", (err) => {
      reject(err);
    });

    archive.pipe(converter);

    const entries = walk(path, includes);
    archive.append("", { name: `${folder}/.placeholder` });
    entries.forEach((file) => {
      archive.file(file, { name: `${folder}/${file}` });
    });

    archive.finalize();
  });
};
