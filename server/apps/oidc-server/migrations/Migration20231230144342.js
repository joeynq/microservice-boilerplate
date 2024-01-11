'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20231230144342 extends Migration {

  async up() {
    this.addSql('alter table "profile_property" add column "ref" varchar(255) not null;');
    this.addSql('alter table "profile_property" rename column "setting" to "customer_setting__id";');
    this.addSql('alter table "profile_property" add constraint "profile_property_customer_setting__id_foreign" foreign key ("customer_setting__id") references "customer_setting" ("_id") on update cascade;');
  }

  async down() {
    this.addSql('alter table "profile_property" drop constraint "profile_property_customer_setting__id_foreign";');

    this.addSql('alter table "profile_property" drop column "ref";');
    this.addSql('alter table "profile_property" rename column "customer_setting__id" to "setting";');
  }

}
exports.Migration20231230144342 = Migration20231230144342;
