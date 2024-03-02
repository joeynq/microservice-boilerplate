'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20240302161410 extends Migration {

  async up() {
    this.addSql('alter table "project" alter column "settings_pms_connector_provider" type varchar(255) using ("settings_pms_connector_provider"::varchar(255));');
    this.addSql('alter table "project" alter column "settings_pms_connector_provider" drop not null;');
    this.addSql('alter table "project" alter column "settings_pms_connector_api_endpoint" type varchar(255) using ("settings_pms_connector_api_endpoint"::varchar(255));');
    this.addSql('alter table "project" alter column "settings_pms_connector_api_endpoint" drop not null;');
    this.addSql('alter table "project" alter column "settings_pms_connector_task_url_pattern" type varchar(255) using ("settings_pms_connector_task_url_pattern"::varchar(255));');
    this.addSql('alter table "project" alter column "settings_pms_connector_task_url_pattern" drop not null;');
  }

  async down() {
    this.addSql('alter table "project" alter column "settings_pms_connector_provider" type varchar(255) using ("settings_pms_connector_provider"::varchar(255));');
    this.addSql('alter table "project" alter column "settings_pms_connector_provider" set not null;');
    this.addSql('alter table "project" alter column "settings_pms_connector_api_endpoint" type varchar(255) using ("settings_pms_connector_api_endpoint"::varchar(255));');
    this.addSql('alter table "project" alter column "settings_pms_connector_api_endpoint" set not null;');
    this.addSql('alter table "project" alter column "settings_pms_connector_task_url_pattern" type varchar(255) using ("settings_pms_connector_task_url_pattern"::varchar(255));');
    this.addSql('alter table "project" alter column "settings_pms_connector_task_url_pattern" set not null;');
  }

}
exports.Migration20240302161410 = Migration20240302161410;
