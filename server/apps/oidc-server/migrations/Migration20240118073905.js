'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20240118073905 extends Migration {

  async up() {
    this.addSql('alter table "resource" rename column "indicator" to "identifier";');
  }

  async down() {
    this.addSql('alter table "resource" rename column "identifier" to "indicator";');
  }

}
exports.Migration20240118073905 = Migration20240118073905;
