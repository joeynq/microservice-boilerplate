'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20240216164954 extends Migration {

  async up() {
    this.addSql('drop table if exists "resource" cascade;');

    this.addSql('alter table "client" add column "group" varchar(255) not null default \'client\', add column "data" jsonb null;');
    this.addSql('alter table "client" alter column "client_secret" type varchar(255) using ("client_secret"::varchar(255));');
    this.addSql('alter table "client" alter column "client_secret" drop not null;');
    this.addSql('alter table "client" alter column "redirect_uris" type text[] using ("redirect_uris"::text[]);');
    this.addSql('alter table "client" alter column "redirect_uris" drop not null;');
  }

  async down() {
    this.addSql('create table "resource" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "deleted_by" varchar(255) null, "deleted_at" timestamptz(0) null, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "identifier" varchar(255) not null, "name" varchar(255) not null, "display_name" varchar(255) not null, "description" varchar(255) null, "secret" varchar(255) not null, "scopes" text[] not null default \'{*}\', "target_audiences" text[] not null default \'{*}\', constraint "resource_pkey" primary key ("_id"));');

    this.addSql('alter table "client" alter column "client_secret" type varchar(255) using ("client_secret"::varchar(255));');
    this.addSql('alter table "client" alter column "client_secret" set not null;');
    this.addSql('alter table "client" alter column "redirect_uris" type text[] using ("redirect_uris"::text[]);');
    this.addSql('alter table "client" alter column "redirect_uris" set not null;');
    this.addSql('alter table "client" drop column "group";');
    this.addSql('alter table "client" drop column "data";');
  }

}
exports.Migration20240216164954 = Migration20240216164954;
