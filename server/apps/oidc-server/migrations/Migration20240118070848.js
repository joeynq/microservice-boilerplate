'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20240118070848 extends Migration {

  async up() {
    this.addSql('create table "resource" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "deleted_by" varchar(255) null, "deleted_at" timestamptz(0) null, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "name" varchar(255) not null, "display_name" varchar(255) not null, "description" varchar(255) null, "secret" varchar(255) not null, "scopes" text[] not null default \'{*}\', "target_audiences" text[] not null default \'{*}\', "customer__id" varchar(255) not null, constraint "resource_pkey" primary key ("_id"));');

    this.addSql('alter table "resource" add constraint "resource_customer__id_foreign" foreign key ("customer__id") references "customer" ("_id") on update cascade;');

    this.addSql('alter table "customer" add column "deleted_by" varchar(255) null, add column "deleted_at" timestamptz(0) null;');
    this.addSql('alter table "customer" drop column "is_deleted";');

    this.addSql('alter table "client" add column "deleted_by" varchar(255) null, add column "deleted_at" timestamptz(0) null;');
    this.addSql('alter table "client" drop column "is_deleted";');

    this.addSql('alter table "account" add column "deleted_by" varchar(255) null, add column "deleted_at" timestamptz(0) null;');
    this.addSql('alter table "account" drop column "is_deleted";');

    this.addSql('alter table "customer_setting" add column "deleted_by" varchar(255) null, add column "deleted_at" timestamptz(0) null;');
    this.addSql('alter table "customer_setting" drop column "is_deleted";');

    this.addSql('alter table "profile_property" add column "deleted_by" varchar(255) null, add column "deleted_at" timestamptz(0) null;');
    this.addSql('alter table "profile_property" drop column "is_deleted";');
  }

  async down() {
    this.addSql('drop table if exists "resource" cascade;');

    this.addSql('alter table "customer" add column "is_deleted" boolean not null default false;');
    this.addSql('alter table "customer" drop column "deleted_by";');
    this.addSql('alter table "customer" drop column "deleted_at";');

    this.addSql('alter table "client" add column "is_deleted" boolean not null default false;');
    this.addSql('alter table "client" drop column "deleted_by";');
    this.addSql('alter table "client" drop column "deleted_at";');

    this.addSql('alter table "account" add column "is_deleted" boolean not null default false;');
    this.addSql('alter table "account" drop column "deleted_by";');
    this.addSql('alter table "account" drop column "deleted_at";');

    this.addSql('alter table "customer_setting" add column "is_deleted" boolean not null default false;');
    this.addSql('alter table "customer_setting" drop column "deleted_by";');
    this.addSql('alter table "customer_setting" drop column "deleted_at";');

    this.addSql('alter table "profile_property" add column "is_deleted" boolean not null default false;');
    this.addSql('alter table "profile_property" drop column "deleted_by";');
    this.addSql('alter table "profile_property" drop column "deleted_at";');
  }

}
exports.Migration20240118070848 = Migration20240118070848;
