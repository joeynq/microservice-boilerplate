"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.command = exports.migrate = void 0;
var core_1 = require("@mikro-orm/core");
var migrations_1 = require("@mikro-orm/migrations");
var commander_1 = require("commander");
var node_path_1 = require("node:path");
var promptly_1 = require("promptly");
var rimraf_1 = require("rimraf");
var requireArg_1 = require("../../utils/requireArg");
var migrate = function (domain, options) { return __awaiter(void 0, void 0, void 0, function () {
    var _a, domainName, _b, env, migrationsDir, entities, config, orm, confirm, migrator;
    return __generator(this, function (_c) {
        var _d, _e;
        switch (_c.label) {
            case 0:
                if (!domain) {
                    console.error("Missing <app> argument");
                    process.exit(0);
                }
                (0, requireArg_1.requireArg)(options, ["config"]);
                _a = domain.split(":"), domainName = _a[0], _b = _a[1], env = _b === void 0 ? "local" : _b;
                migrationsDir = (0, node_path_1.resolve)(process.cwd(), "migrations/".concat(domainName, "/").concat(env));
                return [4 /*yield*/, (_d = "".concat(domainName, "/entities"), Promise.resolve().then(function () { return require(_d); }))];
            case 1:
                entities = _c.sent();
                return [4 /*yield*/, (_e = options.config, Promise.resolve().then(function () { return require(_e); }))];
            case 2:
                config = _c.sent();
                console.log("Running migrations for ".concat(env, " environment..."));
                config.migrations = {
                    snapshot: true,
                    pathTs: migrationsDir,
                    entities: entities,
                };
                if (!config.extensions) {
                    config.extensions = [];
                }
                config.extensions.push(migrations_1.Migrator);
                return [4 /*yield*/, core_1.MikroORM.init(config)];
            case 3:
                orm = _c.sent();
                if (!options.reset) return [3 /*break*/, 9];
                if (!options.yes) return [3 /*break*/, 6];
                return [4 /*yield*/, (0, promptly_1.choose)("Reset flag is set, all data will be lost! Do you want to continue? (y/n)", ["y", "n"])];
            case 4:
                confirm = _c.sent();
                if (!(confirm.toLowerCase() !== "y")) return [3 /*break*/, 6];
                console.log("Aborting...");
                return [4 /*yield*/, orm.close(true)];
            case 5:
                _c.sent();
                process.exit(0);
                _c.label = 6;
            case 6:
                console.log("Removing ".concat(migrationsDir, "..."));
                return [4 /*yield*/, (0, rimraf_1.rimraf)(migrationsDir)];
            case 7:
                _c.sent();
                console.log("Resetting database...");
                return [4 /*yield*/, orm.schema.refreshDatabase()];
            case 8:
                _c.sent();
                _c.label = 9;
            case 9:
                migrator = orm.getMigrator();
                return [4 /*yield*/, migrator.createMigration()];
            case 10:
                _c.sent();
                return [4 /*yield*/, migrator.up()];
            case 11:
                _c.sent();
                return [4 /*yield*/, orm.close(true)];
            case 12:
                _c.sent();
                return [2 /*return*/];
        }
    });
}); };
exports.migrate = migrate;
exports.command = new commander_1.Command()
    .description("run migrations")
    .argument("<domain>", "domain name.")
    .option("-c, --config <path>", "path to config file. default to <domain_dir>/src/config.ts", "<domain_dir>/src/config.ts")
    .option("-r, --reset", "reset migrations")
    .option("-y, --yes", "skip confirmation")
    .action(exports.migrate);
