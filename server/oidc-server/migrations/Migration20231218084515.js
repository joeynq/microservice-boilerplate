'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20231218084515 extends Migration {

  async up() {
    this.addSql('alter table "client" alter column "contacts" type jsonb using ("contacts"::jsonb);');
    this.addSql('alter table "client" alter column "contacts" set not null;');
    this.addSql('alter table "client" alter column "jwks" type jsonb using ("jwks"::jsonb);');
    this.addSql('alter table "client" alter column "jwks" drop not null;');
    this.addSql('alter table "client" drop column "client_id";');
  }

  async down() {
    this.addSql('alter table "client" add column "client_id" varchar(255) not null;');
    this.addSql('alter table "client" alter column "contacts" type jsonb using ("contacts"::jsonb);');
    this.addSql('alter table "client" alter column "contacts" drop not null;');
    this.addSql('alter table "client" alter column "jwks" type jsonb using ("jwks"::jsonb);');
    this.addSql('alter table "client" alter column "jwks" set not null;');
  }

}
exports.Migration20231218084515 = Migration20231218084515;
