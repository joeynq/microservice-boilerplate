"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var core_1 = require("@mikro-orm/core");
var postgresql_1 = require("@mikro-orm/postgresql");
var infra_1 = require("@module/infra");
var domainAuth = (0, infra_1.requireDomain)("@domain/auth");
exports.default = (0, core_1.defineConfig)({
    entities: domainAuth.entities,
    dbName: "auth",
    host: "localhost",
    user: "postgres",
    password: "postgres",
    driver: postgresql_1.PostgreSqlDriver,
});
