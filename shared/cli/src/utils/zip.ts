/* eslint-disable import/order */
import archiver from "archiver";
import { Writable } from "node:stream";
import { walk } from "./walk";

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
