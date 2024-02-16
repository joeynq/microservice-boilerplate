'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20240216065817 extends Migration {

  async up() {
    this.addSql('alter table "client" drop constraint "client_customer__id_foreign";');

    this.addSql('alter table "account" drop constraint "account_customer__id_foreign";');

    this.addSql('alter table "customer_setting" drop constraint "customer_setting_customer__id_foreign";');

    this.addSql('alter table "resource" drop constraint "resource_customer__id_foreign";');

    this.addSql('alter table "profile_property" drop constraint "profile_property_customer_setting__id_foreign";');

    this.addSql('create table "setting" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "deleted_by" varchar(255) null, "deleted_at" timestamptz(0) null, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "name" varchar(255) not null, "description" varchar(255) null, "schema" jsonb not null, constraint "setting_pkey" primary key ("_id"));');

    this.addSql('drop table if exists "customer" cascade;');

    this.addSql('drop table if exists "customer_setting" cascade;');

    this.addSql('alter table "account" drop column "customer__id";');

    this.addSql('alter table "client" add column "webhook_account" varchar(255) null;');
    this.addSql('alter table "client" drop column "customer__id";');

    this.addSql('alter table "resource" drop column "customer__id";');

    this.addSql('alter table "profile_property" rename column "customer_setting__id" to "setting__id";');
    this.addSql('alter table "profile_property" add constraint "profile_property_setting__id_foreign" foreign key ("setting__id") references "setting" ("_id") on update cascade;');
  }

  async down() {
    this.addSql('alter table "profile_property" drop constraint "profile_property_setting__id_foreign";');

    this.addSql('create table "customer" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "deleted_by" varchar(255) null, "deleted_at" timestamptz(0) null, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "name" varchar(255) not null, constraint "customer_pkey" primary key ("_id"));');

    this.addSql('create table "customer_setting" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "deleted_by" varchar(255) null, "deleted_at" timestamptz(0) null, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "customer__id" varchar(255) null, "name" varchar(255) not null, "description" varchar(255) null, "schema" jsonb not null, constraint "customer_setting_pkey" primary key ("_id"));');

    this.addSql('alter table "customer_setting" add constraint "customer_setting_customer__id_foreign" foreign key ("customer__id") references "customer" ("_id") on update cascade on delete set null;');

    this.addSql('drop table if exists "setting" cascade;');

    this.addSql('alter table "client" add column "customer__id" varchar(255) not null;');
    this.addSql('alter table "client" add constraint "client_customer__id_foreign" foreign key ("customer__id") references "customer" ("_id") on update cascade;');
    this.addSql('alter table "client" drop column "webhook_account";');

    this.addSql('alter table "account" add column "customer__id" varchar(255) not null;');
    this.addSql('alter table "account" add constraint "account_customer__id_foreign" foreign key ("customer__id") references "customer" ("_id") on update cascade;');

    this.addSql('alter table "profile_property" rename column "setting__id" to "customer_setting__id";');
    this.addSql('alter table "profile_property" add constraint "profile_property_customer_setting__id_foreign" foreign key ("customer_setting__id") references "customer_setting" ("_id") on update cascade;');

    this.addSql('alter table "resource" add column "customer__id" varchar(255) not null;');
    this.addSql('alter table "resource" add constraint "resource_customer__id_foreign" foreign key ("customer__id") references "customer" ("_id") on update cascade;');
  }

}
exports.Migration20240216065817 = Migration20240216065817;
