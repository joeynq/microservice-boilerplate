'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20240302162207 extends Migration {

  async up() {
    this.addSql('alter table "member" alter column "position" type text using ("position"::text);');

    this.addSql('alter table "task" alter column "type" type text using ("type"::text);');
    this.addSql('alter table "task" alter column "status" type text using ("status"::text);');
  }

  async down() {
    this.addSql('alter table "member" alter column "position" type text using ("position"::text);');

    this.addSql('alter table "task" alter column "type" type text using ("type"::text);');
    this.addSql('alter table "task" alter column "status" type text using ("status"::text);');
  }

}
exports.Migration20240302162207 = Migration20240302162207;
