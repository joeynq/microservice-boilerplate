'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20240216173040 extends Migration {

  async up() {
    this.addSql('alter table "client" add column "identifier" varchar(255) not null;');
  }

  async down() {
    this.addSql('alter table "client" drop column "identifier";');
  }

}
exports.Migration20240216173040 = Migration20240216173040;
