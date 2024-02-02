'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20240202085237 extends Migration {

  async up() {
    this.addSql('alter table "profile_property" add column "name" varchar(255) not null;');
  }

  async down() {
    this.addSql('alter table "profile_property" drop column "name";');
  }

}
exports.Migration20240202085237 = Migration20240202085237;
