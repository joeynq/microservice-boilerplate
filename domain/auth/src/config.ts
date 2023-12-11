import { defineConfig } from "@mikro-orm/postgresql";
import "reflect-metadata";
import * as entities from "./entities";

export default defineConfig({
  entities: Object.values(entities),
  dbName: "auth",
  host: "localhost",
  user: "postgres",
  password: "postgres",
});
