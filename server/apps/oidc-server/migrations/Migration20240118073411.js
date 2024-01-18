'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20240118073411 extends Migration {

  async up() {
    this.addSql('alter table "resource" add column "indicator" varchar(255) not null;');
  }

  async down() {
    this.addSql('alter table "resource" drop column "indicator";');
  }

}
exports.Migration20240118073411 = Migration20240118073411;
