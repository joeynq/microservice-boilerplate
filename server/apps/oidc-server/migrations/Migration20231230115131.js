'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20231230115131 extends Migration {

  async up() {
    this.addSql('alter table "profile_property" drop constraint "profile_property_setting__id_foreign";');

    this.addSql('alter table "customer_setting" add column "schema" jsonb not null;');
    this.addSql('drop index "customer_setting_schema_type_index";');
    this.addSql('drop index "customer_setting_schema_items_type_index";');
    this.addSql('alter table "customer_setting" drop column "schema_min_length";');
    this.addSql('alter table "customer_setting" drop column "schema_max_length";');
    this.addSql('alter table "customer_setting" drop column "schema_pattern";');
    this.addSql('alter table "customer_setting" drop column "schema_format";');
    this.addSql('alter table "customer_setting" drop column "schema_enum";');
    this.addSql('alter table "customer_setting" drop column "schema_const";');
    this.addSql('alter table "customer_setting" drop column "schema_type";');
    this.addSql('alter table "customer_setting" drop column "schema_title";');
    this.addSql('alter table "customer_setting" drop column "schema_description";');
    this.addSql('alter table "customer_setting" drop column "schema_default";');
    this.addSql('alter table "customer_setting" drop column "schema_examples";');
    this.addSql('alter table "customer_setting" drop column "schema_minimum";');
    this.addSql('alter table "customer_setting" drop column "schema_maximum";');
    this.addSql('alter table "customer_setting" drop column "schema_exclusive_minimum";');
    this.addSql('alter table "customer_setting" drop column "schema_exclusive_maximum";');
    this.addSql('alter table "customer_setting" drop column "schema_multiple_of";');
    this.addSql('alter table "customer_setting" drop column "schema_properties";');
    this.addSql('alter table "customer_setting" drop column "schema_required";');
    this.addSql('alter table "customer_setting" drop column "schema_additional_properties";');
    this.addSql('alter table "customer_setting" drop column "schema_max_properties";');
    this.addSql('alter table "customer_setting" drop column "schema_min_properties";');
    this.addSql('alter table "customer_setting" drop column "schema_dependencies";');
    this.addSql('alter table "customer_setting" drop column "schema_items_type";');
    this.addSql('alter table "customer_setting" drop column "schema_min_items";');
    this.addSql('alter table "customer_setting" drop column "schema_items_title";');
    this.addSql('alter table "customer_setting" drop column "schema_max_items";');
    this.addSql('alter table "customer_setting" drop column "schema_items_description";');
    this.addSql('alter table "customer_setting" drop column "schema_unique_items";');
    this.addSql('alter table "customer_setting" drop column "schema_items_default";');
    this.addSql('alter table "customer_setting" drop column "schema_contains";');
    this.addSql('alter table "customer_setting" drop column "schema_items_examples";');

    this.addSql('alter table "profile_property" add column "setting" varchar(255) not null;');
    this.addSql('alter table "profile_property" drop column "setting__id";');
  }

  async down() {
    this.addSql('alter table "customer_setting" add column "schema_min_length" int null, add column "schema_max_length" int null, add column "schema_pattern" varchar(255) null, add column "schema_format" text null, add column "schema_enum" text[] null, add column "schema_const" varchar(255) null, add column "schema_type" text not null, add column "schema_title" varchar(255) null, add column "schema_description" varchar(255) null, add column "schema_default" varchar(255) null, add column "schema_examples" text[] null, add column "schema_minimum" int null, add column "schema_maximum" int null, add column "schema_exclusive_minimum" int null, add column "schema_exclusive_maximum" int null, add column "schema_multiple_of" int null, add column "schema_properties" jsonb null, add column "schema_required" text[] null, add column "schema_additional_properties" boolean null, add column "schema_max_properties" int null, add column "schema_min_properties" int null, add column "schema_dependencies" varchar(255) null, add column "schema_items_type" text null, add column "schema_min_items" int null, add column "schema_items_title" varchar(255) null, add column "schema_max_items" int null, add column "schema_items_description" varchar(255) null, add column "schema_unique_items" boolean null, add column "schema_items_default" varchar(255) null, add column "schema_contains" varchar(255) null, add column "schema_items_examples" text[] null;');
    this.addSql('alter table "customer_setting" drop column "schema";');
    this.addSql('create index "customer_setting_schema_type_index" on "customer_setting" ("schema_type");');
    this.addSql('create index "customer_setting_schema_items_type_index" on "customer_setting" ("schema_items_type");');

    this.addSql('alter table "profile_property" add column "setting__id" varchar(255) null;');
    this.addSql('alter table "profile_property" add constraint "profile_property_setting__id_foreign" foreign key ("setting__id") references "customer_setting" ("_id") on update cascade on delete set null;');
    this.addSql('alter table "profile_property" drop column "setting";');
  }

}
exports.Migration20231230115131 = Migration20231230115131;
