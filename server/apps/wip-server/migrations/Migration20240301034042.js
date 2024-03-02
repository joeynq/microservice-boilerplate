'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20240301034042 extends Migration {

  async up() {
    this.addSql('create table "member_access_token" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "deleted_by" varchar(255) null, "deleted_at" timestamptz(0) null, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "member__id" varchar(255) not null, "provider" varchar(255) not null, "access_token" varchar(255) not null, "last_used_at" timestamptz(0) null, constraint "member_access_token_pkey" primary key ("_id"));');

    this.addSql('alter table "member_access_token" add constraint "member_access_token_member__id_foreign" foreign key ("member__id") references "member" ("_id") on update cascade;');

    this.addSql('alter table "project" add column "settings_pms_connector_provider" varchar(255) not null, add column "settings_pms_connector_api_endpoint" varchar(255) not null, add column "settings_pms_connector_task_url_pattern" varchar(255) not null;');
    this.addSql('alter table "project" alter column "settings_duration_wk" type smallint using ("settings_duration_wk"::smallint);');
    this.addSql('alter table "project" alter column "settings_duration_wk" set not null;');
    this.addSql('alter table "project" alter column "settings_start_dow" type smallint using ("settings_start_dow"::smallint);');
    this.addSql('alter table "project" alter column "settings_start_dow" set not null;');
    this.addSql('alter table "project" alter column "settings_planning_dow" type smallint using ("settings_planning_dow"::smallint);');
    this.addSql('alter table "project" alter column "settings_planning_dow" set not null;');
    this.addSql('alter table "project" alter column "settings_daily_meeting_at" type varchar(255) using ("settings_daily_meeting_at"::varchar(255));');
    this.addSql('alter table "project" alter column "settings_daily_meeting_at" set not null;');
    this.addSql('alter table "project" alter column "settings_daily_meeting_duration" type int using ("settings_daily_meeting_duration"::int);');
    this.addSql('alter table "project" alter column "settings_daily_meeting_duration" set not null;');
    this.addSql('alter table "project" drop column "task_url_patter";');
  }

  async down() {
    this.addSql('drop table if exists "member_access_token" cascade;');

    this.addSql('alter table "project" add column "task_url_patter" varchar(255) null;');
    this.addSql('alter table "project" alter column "settings_duration_wk" type smallint using ("settings_duration_wk"::smallint);');
    this.addSql('alter table "project" alter column "settings_duration_wk" drop not null;');
    this.addSql('alter table "project" alter column "settings_start_dow" type smallint using ("settings_start_dow"::smallint);');
    this.addSql('alter table "project" alter column "settings_start_dow" drop not null;');
    this.addSql('alter table "project" alter column "settings_planning_dow" type smallint using ("settings_planning_dow"::smallint);');
    this.addSql('alter table "project" alter column "settings_planning_dow" drop not null;');
    this.addSql('alter table "project" alter column "settings_daily_meeting_at" type varchar(255) using ("settings_daily_meeting_at"::varchar(255));');
    this.addSql('alter table "project" alter column "settings_daily_meeting_at" drop not null;');
    this.addSql('alter table "project" alter column "settings_daily_meeting_duration" type int using ("settings_daily_meeting_duration"::int);');
    this.addSql('alter table "project" alter column "settings_daily_meeting_duration" drop not null;');
    this.addSql('alter table "project" drop column "settings_pms_connector_provider";');
    this.addSql('alter table "project" drop column "settings_pms_connector_api_endpoint";');
    this.addSql('alter table "project" drop column "settings_pms_connector_task_url_pattern";');
  }

}
exports.Migration20240301034042 = Migration20240301034042;
