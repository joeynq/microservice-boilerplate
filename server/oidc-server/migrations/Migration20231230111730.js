'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20231230111730 extends Migration {

  async up() {
    this.addSql('alter table "interaction" drop constraint "interaction_data__id_foreign";');

    this.addSql('alter table "account" drop constraint "account_profile__id_foreign";');

    this.addSql('alter table "replay_detection" drop constraint "replay_detection_data__id_foreign";');

    this.addSql('alter table "session" drop constraint "session_data__id_foreign";');

    this.addSql('alter table "registration_access_token" drop constraint "registration_access_token_data__id_foreign";');

    this.addSql('alter table "refresh_token" drop constraint "refresh_token_data__id_foreign";');

    this.addSql('alter table "pushed_authorization_request" drop constraint "pushed_authorization_request_data__id_foreign";');

    this.addSql('alter table "initial_access_token" drop constraint "initial_access_token_data__id_foreign";');

    this.addSql('alter table "device_code" drop constraint "device_code_data__id_foreign";');

    this.addSql('alter table "access_token" drop constraint "access_token_data__id_foreign";');

    this.addSql('create table "customer_setting" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "customer__id" varchar(255) null, "name" varchar(255) not null, "description" varchar(255) not null, "schema_min_length" int null, "schema_max_length" int null, "schema_pattern" varchar(255) null, "schema_format" text null, "schema_enum" text[] null, "schema_const" varchar(255) null, "schema_type" text not null, "schema_title" varchar(255) null, "schema_description" varchar(255) null, "schema_default" varchar(255) null, "schema_examples" text[] null, "schema_minimum" int null, "schema_maximum" int null, "schema_exclusive_minimum" int null, "schema_exclusive_maximum" int null, "schema_multiple_of" int null, "schema_properties" jsonb null, "schema_required" text[] null, "schema_additional_properties" boolean null, "schema_max_properties" int null, "schema_min_properties" int null, "schema_dependencies" varchar(255) null, "schema_items_type" text null, "schema_min_items" int null, "schema_items_title" varchar(255) null, "schema_max_items" int null, "schema_items_description" varchar(255) null, "schema_unique_items" boolean null, "schema_items_default" varchar(255) null, "schema_contains" varchar(255) null, "schema_items_examples" text[] null, constraint "customer_setting_pkey" primary key ("_id"));');
    this.addSql('create index "customer_setting_schema_type_index" on "customer_setting" ("schema_type");');
    this.addSql('create index "customer_setting_schema_items_type_index" on "customer_setting" ("schema_items_type");');

    this.addSql('create table "profile_property" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "setting__id" varchar(255) null, "value" varchar(255) not null, "account__id" varchar(255) not null, constraint "profile_property_pkey" primary key ("_id"));');

    this.addSql('alter table "customer_setting" add constraint "customer_setting_customer__id_foreign" foreign key ("customer__id") references "customer" ("_id") on update cascade on delete set null;');

    this.addSql('alter table "profile_property" add constraint "profile_property_setting__id_foreign" foreign key ("setting__id") references "customer_setting" ("_id") on update cascade on delete set null;');
    this.addSql('alter table "profile_property" add constraint "profile_property_account__id_foreign" foreign key ("account__id") references "account" ("_id") on update cascade;');

    this.addSql('drop table if exists "authorization_code" cascade;');

    this.addSql('drop table if exists "client_credentials" cascade;');

    this.addSql('drop table if exists "interaction_data" cascade;');

    this.addSql('drop table if exists "interaction" cascade;');

    this.addSql('drop table if exists "profile" cascade;');

    this.addSql('drop table if exists "replay_detection_data" cascade;');

    this.addSql('drop table if exists "replay_detection" cascade;');

    this.addSql('drop table if exists "session_data" cascade;');

    this.addSql('drop table if exists "session" cascade;');

    this.addSql('drop table if exists "token_data" cascade;');

    this.addSql('drop table if exists "registration_access_token" cascade;');

    this.addSql('drop table if exists "refresh_token" cascade;');

    this.addSql('drop table if exists "pushed_authorization_request" cascade;');

    this.addSql('drop table if exists "initial_access_token" cascade;');

    this.addSql('drop table if exists "device_code" cascade;');

    this.addSql('drop table if exists "access_token" cascade;');

    this.addSql('alter table "client" drop column "data";');
    this.addSql('alter table "client" drop column "expires_at";');
    this.addSql('alter table "client" drop column "consumed_at";');

    this.addSql('alter table "account" alter column "phone_number_verified" type boolean using ("phone_number_verified"::boolean);');
    this.addSql('alter table "account" alter column "phone_number_verified" drop not null;');
    this.addSql('alter table "account" drop constraint "account_profile__id_unique";');
    this.addSql('alter table "account" drop column "profile__id";');
    this.addSql('alter table "account" rename column "phone_number" to "phone_number_phone_number";');
    this.addSql('alter table "account" rename column "country_code" to "phone_number_country_code";');
  }

  async down() {
    this.addSql('alter table "profile_property" drop constraint "profile_property_setting__id_foreign";');

    this.addSql('create table "authorization_code" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "expires_at" timestamptz(0) null, "consumed_at" timestamptz(0) null, "grant_id" varchar(255) null, "data" jsonb null, constraint "authorization_code_pkey" primary key ("_id"));');

    this.addSql('create table "client_credentials" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "expires_at" timestamptz(0) null, "consumed_at" timestamptz(0) null, "data" jsonb null, constraint "client_credentials_pkey" primary key ("_id"));');

    this.addSql('create table "interaction_data" ("_id" varchar(255) not null, "jti" varchar(255) not null, "exp" int not null, "iat" int not null, "kind" varchar(255) not null, "uid" varchar(255) not null, "return_to" varchar(255) not null, "params" varchar(255) not null, "session" varchar(255) null, "last_submission" varchar(255) null, "signed" text[] null, "result" varchar(255) null, constraint "interaction_data_pkey" primary key ("_id"));');

    this.addSql('create table "interaction" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "expires_at" timestamptz(0) null, "consumed_at" timestamptz(0) null, "data__id" varchar(255) not null, constraint "interaction_pkey" primary key ("_id"));');
    this.addSql('alter table "interaction" add constraint "interaction_data__id_unique" unique ("data__id");');

    this.addSql('create table "profile" ("_id" varchar(255) not null, "given_name" varchar(255) null, "family_name" varchar(255) null, "profile_picture" varchar(255) null, "locale" varchar(5) null, constraint "profile_pkey" primary key ("_id"));');

    this.addSql('create table "replay_detection_data" ("_id" varchar(255) not null, "jti" varchar(255) not null, "exp" int not null, "iat" int not null, "kind" varchar(255) not null, constraint "replay_detection_data_pkey" primary key ("_id"));');

    this.addSql('create table "replay_detection" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "data__id" varchar(255) not null, "expires_at" timestamptz(0) null, "consumed_at" timestamptz(0) null, constraint "replay_detection_pkey" primary key ("_id"));');
    this.addSql('alter table "replay_detection" add constraint "replay_detection_data__id_unique" unique ("data__id");');

    this.addSql('create table "session_data" ("_id" varchar(255) not null, "jti" varchar(255) not null, "exp" int not null, "iat" int not null, "kind" varchar(255) not null, "uid" varchar(255) not null, "account__id" varchar(255) not null, "authorizations" varchar(255) null, "login_ts" int not null, "acr" varchar(255) not null, "amr" text[] not null, "transient" boolean not null, "state" varchar(255) not null, constraint "session_data_pkey" primary key ("_id"));');

    this.addSql('create table "session" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "expires_at" timestamptz(0) null, "consumed_at" timestamptz(0) null, "data__id" varchar(255) not null, "uid" varchar(255) not null, constraint "session_pkey" primary key ("_id"));');
    this.addSql('alter table "session" add constraint "session_data__id_unique" unique ("data__id");');

    this.addSql('create table "token_data" ("_id" varchar(255) not null, "jti" varchar(255) not null, "exp" int not null, "iat" int not null, "kind" text not null, "format" varchar(255) not null, "account__id" varchar(255) not null, "client__id" varchar(255) not null, "aud" text[] not null, "auth_time" int not null, "claims" varchar(255) not null, "expires_with_session" boolean not null, "grant_id" varchar(255) not null, "extra" varchar(255) null, "code_challenge" varchar(255) null, "code_challenge_method" varchar(255) null, "session_uid" varchar(255) null, "nonce" varchar(255) null, "redirect_uri" varchar(255) null, "acr" varchar(255) null, "amr" text[] null, "scope" varchar(255) null, "sid" varchar(255) not null, "x5t#s256" varchar(255) null, "jkt" varchar(255) null, "error_description" varchar(255) null, "params" varchar(255) null, "user_code" varchar(255) null, "device_info" varchar(255) null, "in_flight" boolean null, "error" varchar(255) null, "request" varchar(255) null, "rotations" int null, "iiat" int null, "gty" varchar(255) null, "policies" text[] null, constraint "token_data_pkey" primary key ("_id"));');
    this.addSql('create index "token_data_kind_index" on "token_data" ("kind");');

    this.addSql('create table "registration_access_token" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "expires_at" timestamptz(0) null, "consumed_at" timestamptz(0) null, "data__id" varchar(255) not null, constraint "registration_access_token_pkey" primary key ("_id"));');
    this.addSql('alter table "registration_access_token" add constraint "registration_access_token_data__id_unique" unique ("data__id");');

    this.addSql('create table "refresh_token" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "expires_at" timestamptz(0) null, "consumed_at" timestamptz(0) null, "grant_id" varchar(255) null, "data__id" varchar(255) not null, constraint "refresh_token_pkey" primary key ("_id"));');
    this.addSql('alter table "refresh_token" add constraint "refresh_token_data__id_unique" unique ("data__id");');

    this.addSql('create table "pushed_authorization_request" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "expires_at" timestamptz(0) null, "consumed_at" timestamptz(0) null, "data__id" varchar(255) not null, constraint "pushed_authorization_request_pkey" primary key ("_id"));');
    this.addSql('alter table "pushed_authorization_request" add constraint "pushed_authorization_request_data__id_unique" unique ("data__id");');

    this.addSql('create table "initial_access_token" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "expires_at" timestamptz(0) null, "consumed_at" timestamptz(0) null, "data__id" varchar(255) not null, constraint "initial_access_token_pkey" primary key ("_id"));');
    this.addSql('alter table "initial_access_token" add constraint "initial_access_token_data__id_unique" unique ("data__id");');

    this.addSql('create table "device_code" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "expires_at" timestamptz(0) null, "consumed_at" timestamptz(0) null, "grant_id" varchar(255) null, "data__id" varchar(255) not null, "user_code" varchar(255) null, constraint "device_code_pkey" primary key ("_id"));');
    this.addSql('alter table "device_code" add constraint "device_code_data__id_unique" unique ("data__id");');

    this.addSql('create table "access_token" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz(0) not null, "date_update" timestamptz(0) null, "expires_at" timestamptz(0) null, "consumed_at" timestamptz(0) null, "grant_id" varchar(255) null, "data__id" varchar(255) not null, constraint "access_token_pkey" primary key ("_id"));');
    this.addSql('alter table "access_token" add constraint "access_token_data__id_unique" unique ("data__id");');

    this.addSql('alter table "interaction" add constraint "interaction_data__id_foreign" foreign key ("data__id") references "interaction_data" ("_id") on update cascade;');

    this.addSql('alter table "replay_detection" add constraint "replay_detection_data__id_foreign" foreign key ("data__id") references "replay_detection_data" ("_id") on update cascade;');

    this.addSql('alter table "session_data" add constraint "session_data_account__id_foreign" foreign key ("account__id") references "account" ("_id") on update cascade;');

    this.addSql('alter table "session" add constraint "session_data__id_foreign" foreign key ("data__id") references "session_data" ("_id") on update cascade;');

    this.addSql('alter table "token_data" add constraint "token_data_account__id_foreign" foreign key ("account__id") references "account" ("_id") on update cascade;');
    this.addSql('alter table "token_data" add constraint "token_data_client__id_foreign" foreign key ("client__id") references "client" ("_id") on update cascade;');

    this.addSql('alter table "registration_access_token" add constraint "registration_access_token_data__id_foreign" foreign key ("data__id") references "token_data" ("_id") on update cascade;');

    this.addSql('alter table "refresh_token" add constraint "refresh_token_data__id_foreign" foreign key ("data__id") references "token_data" ("_id") on update cascade;');

    this.addSql('alter table "pushed_authorization_request" add constraint "pushed_authorization_request_data__id_foreign" foreign key ("data__id") references "token_data" ("_id") on update cascade;');

    this.addSql('alter table "initial_access_token" add constraint "initial_access_token_data__id_foreign" foreign key ("data__id") references "token_data" ("_id") on update cascade;');

    this.addSql('alter table "device_code" add constraint "device_code_data__id_foreign" foreign key ("data__id") references "token_data" ("_id") on update cascade;');

    this.addSql('alter table "access_token" add constraint "access_token_data__id_foreign" foreign key ("data__id") references "token_data" ("_id") on update cascade;');

    this.addSql('drop table if exists "customer_setting" cascade;');

    this.addSql('drop table if exists "profile_property" cascade;');

    this.addSql('alter table "client" add column "data" jsonb null, add column "expires_at" timestamptz(0) null, add column "consumed_at" timestamptz(0) null;');

    this.addSql('alter table "account" add column "profile__id" varchar(255) not null;');
    this.addSql('alter table "account" alter column "phone_number_verified" type boolean using ("phone_number_verified"::boolean);');
    this.addSql('alter table "account" alter column "phone_number_verified" set not null;');
    this.addSql('alter table "account" add constraint "account_profile__id_foreign" foreign key ("profile__id") references "profile" ("_id") on update cascade;');
    this.addSql('alter table "account" rename column "phone_number_phone_number" to "phone_number";');
    this.addSql('alter table "account" rename column "phone_number_country_code" to "country_code";');
    this.addSql('alter table "account" add constraint "account_profile__id_unique" unique ("profile__id");');
  }

}
exports.Migration20231230111730 = Migration20231230111730;
