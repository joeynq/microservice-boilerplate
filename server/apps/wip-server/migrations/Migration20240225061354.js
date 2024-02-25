'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20240225061354 extends Migration {

  async up() {
    this.addSql('alter table "member" alter column "first_name" type varchar(255) using ("first_name"::varchar(255));');
    this.addSql('alter table "member" alter column "first_name" drop not null;');
    this.addSql('alter table "member" alter column "last_name" type varchar(255) using ("last_name"::varchar(255));');
    this.addSql('alter table "member" alter column "last_name" drop not null;');
    this.addSql('alter table "member" alter column "email" type varchar(255) using ("email"::varchar(255));');
    this.addSql('alter table "member" alter column "email" drop not null;');
  }

  async down() {
    this.addSql('alter table "member" alter column "first_name" type varchar(255) using ("first_name"::varchar(255));');
    this.addSql('alter table "member" alter column "first_name" set not null;');
    this.addSql('alter table "member" alter column "last_name" type varchar(255) using ("last_name"::varchar(255));');
    this.addSql('alter table "member" alter column "last_name" set not null;');
    this.addSql('alter table "member" alter column "email" type varchar(255) using ("email"::varchar(255));');
    this.addSql('alter table "member" alter column "email" set not null;');
  }

}
exports.Migration20240225061354 = Migration20240225061354;
