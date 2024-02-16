'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20240216032448 extends Migration {

  async up() {
    this.addSql('create table "member" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "deleted_by" varchar(255) null, "deleted_at" timestamptz(0) null, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "identifier" varchar(255) not null, "first_name" varchar(255) not null, "last_name" varchar(255) not null, "email" varchar(255) not null, "position" text null, constraint "member_pkey" primary key ("_id"));');

    this.addSql('create table "project" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "deleted_by" varchar(255) null, "deleted_at" timestamptz(0) null, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "name" varchar(255) not null, "task_url_patter" varchar(255) null, "branch_url_pattern" varchar(255) null, "settings_duration_wk" smallint null default 2, "settings_start_dow" smallint null default 1, "settings_planning_dow" smallint null default 5, "settings_daily_meeting_at" varchar(255) null default \'09:00\', "settings_daily_meeting_duration" int null default 15, "settings_default_total_points_per_member" int null, "start_date" timestamptz(0) null, "expected_end_date" timestamptz(0) null, "actual_end_date" timestamptz(0) null, constraint "project_pkey" primary key ("_id"));');

    this.addSql('create table "membership" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "deleted_by" varchar(255) null, "deleted_at" timestamptz(0) null, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "project__id" varchar(255) not null, "member__id" varchar(255) not null, "is_lead" boolean not null default false, "is_owner" boolean not null default false, "membership" varchar(255) not null default \'invited\', constraint "membership_pkey" primary key ("_id"));');

    this.addSql('create table "sprint" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "deleted_by" varchar(255) null, "deleted_at" timestamptz(0) null, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "project__id" varchar(255) null, "sprint_number" int not null, "story_points_expected" int not null, "story_points_completed" int not null default 0, "start_date" timestamptz(0) not null, "end_date" timestamptz(0) not null, "is_complete" boolean not null default false, constraint "sprint_pkey" primary key ("_id"));');

    this.addSql('create table "task" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "deleted_by" varchar(255) null, "deleted_at" timestamptz(0) null, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "indicator" varchar(255) not null, "title" varchar(255) not null, "description" varchar(255) null, "type" text not null, "status" text not null default \'backlog\', "important" boolean not null default false, "estimated_points" int not null, "start_date" timestamptz(0) null, "expected_end_date" timestamptz(0) null, "actual_end_date" timestamptz(0) null, "assignee__id" varchar(255) null, constraint "task_pkey" primary key ("_id"));');

    this.addSql('alter table "membership" add constraint "membership_project__id_foreign" foreign key ("project__id") references "project" ("_id") on update cascade;');
    this.addSql('alter table "membership" add constraint "membership_member__id_foreign" foreign key ("member__id") references "member" ("_id") on update cascade;');

    this.addSql('alter table "sprint" add constraint "sprint_project__id_foreign" foreign key ("project__id") references "project" ("_id") on update cascade on delete cascade;');

    this.addSql('alter table "task" add constraint "task_assignee__id_foreign" foreign key ("assignee__id") references "membership" ("_id") on update cascade on delete set null;');
  }

  async down() {
    this.addSql('alter table "membership" drop constraint "membership_member__id_foreign";');

    this.addSql('alter table "membership" drop constraint "membership_project__id_foreign";');

    this.addSql('alter table "sprint" drop constraint "sprint_project__id_foreign";');

    this.addSql('alter table "task" drop constraint "task_assignee__id_foreign";');

    this.addSql('drop table if exists "member" cascade;');

    this.addSql('drop table if exists "project" cascade;');

    this.addSql('drop table if exists "membership" cascade;');

    this.addSql('drop table if exists "sprint" cascade;');

    this.addSql('drop table if exists "task" cascade;');
  }

}
exports.Migration20240216032448 = Migration20240216032448;
