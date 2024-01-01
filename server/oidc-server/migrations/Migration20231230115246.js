'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20231230115246 extends Migration {

  async up() {
    this.addSql('alter table "customer_setting" add column "schema_$id" varchar(255) not null, add column "schema_type" text not null, add column "schema_title" varchar(255) null, add column "schema_description" varchar(255) null, add column "schema_default" varchar(255) null, add column "schema_examples" text[] null, add column "schema_required" text[] null, add column "schema_additional_properties" boolean null, add column "schema_max_properties" int null, add column "schema_min_properties" int null, add column "schema_dependencies" varchar(255) null, add column "schema_enum" text[] null, add column "schema_const" varchar(255) null;');
    this.addSql('alter table "customer_setting" alter column "description" type varchar(255) using ("description"::varchar(255));');
    this.addSql('alter table "customer_setting" alter column "description" drop not null;');
    this.addSql('alter table "customer_setting" rename column "schema" to "schema_properties";');
    this.addSql('create index "customer_setting_schema_type_index" on "customer_setting" ("schema_type");');
  }

  async down() {
    this.addSql('alter table "customer_setting" alter column "description" type varchar(255) using ("description"::varchar(255));');
    this.addSql('alter table "customer_setting" alter column "description" set not null;');
    this.addSql('drop index "customer_setting_schema_type_index";');
    this.addSql('alter table "customer_setting" drop column "schema_$id";');
    this.addSql('alter table "customer_setting" drop column "schema_type";');
    this.addSql('alter table "customer_setting" drop column "schema_title";');
    this.addSql('alter table "customer_setting" drop column "schema_description";');
    this.addSql('alter table "customer_setting" drop column "schema_default";');
    this.addSql('alter table "customer_setting" drop column "schema_examples";');
    this.addSql('alter table "customer_setting" drop column "schema_required";');
    this.addSql('alter table "customer_setting" drop column "schema_additional_properties";');
    this.addSql('alter table "customer_setting" drop column "schema_max_properties";');
    this.addSql('alter table "customer_setting" drop column "schema_min_properties";');
    this.addSql('alter table "customer_setting" drop column "schema_dependencies";');
    this.addSql('alter table "customer_setting" drop column "schema_enum";');
    this.addSql('alter table "customer_setting" drop column "schema_const";');
    this.addSql('alter table "customer_setting" rename column "schema_properties" to "schema";');
  }

}
exports.Migration20231230115246 = Migration20231230115246;
