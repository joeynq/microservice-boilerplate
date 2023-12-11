import { entities } from "@domain/auth";
import { defineConfig } from "@mikro-orm/postgresql";
import path from "path";
import "reflect-metadata";

export default defineConfig({
  entities,
  dbName: "auth",
  host: "localhost",
  user: "postgres",
  password: "postgres",
  migrations: {
    pathTs: path.resolve(__dirname, "./migrations"),
  },
});
