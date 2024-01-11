'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20231218063411 extends Migration {

  async up() {
    this.addSql('alter table "client" drop constraint "client_data__id_foreign";');

    this.addSql('drop table if exists "client_metadata" cascade;');

    this.addSql('alter table "client" add column "data" jsonb null, add column "application_type" text not null default \'web\', add column "client_name" varchar(255) not null, add column "client_id" varchar(255) not null, add column "client_secret" varchar(255) not null, add column "client_uri" varchar(255) null, add column "contacts" jsonb null, add column "default_acr_values" jsonb null, add column "default_max_age" int null, add column "jwks" jsonb not null, add column "grant_types" text[] not null default \'{authorization_code}\', add column "id_token_signed_response_alg" text null, add column "initiate_login_uri" varchar(255) null, add column "jwks_uri" varchar(255) null, add column "logo_uri" varchar(255) null, add column "policy_uri" varchar(255) null, add column "post_logout_redirect_uris" text[] not null default \'{}\', add column "redirect_uris" text[] not null, add column "require_auth_time" boolean not null default false, add column "response_types" text[] not null default \'{code}\', add column "scopes" text[] not null default \'{openid}\', add column "sector_identifier_uri" varchar(255) null, add column "subject_type" text null, add column "token_endpoint_auth_method" text null, add column "tos_uri" varchar(255) null, add column "user_info_signed_response_alg" text null;');
    this.addSql('alter table "client" drop constraint "client_data__id_unique";');
    this.addSql('alter table "client" rename column "data__id" to "customer__id";');
    this.addSql('alter table "client" add constraint "client_customer__id_foreign" foreign key ("customer__id") references "customer" ("_id") on update cascade;');

    this.addSql('alter table "account" add column "customer__id" varchar(255) not null;');
    this.addSql('alter table "account" add constraint "account_customer__id_foreign" foreign key ("customer__id") references "customer" ("_id") on update cascade;');
  }

  async down() {
    this.addSql('create table "client_metadata" ("_id" varchar(255) not null, "customer__id" varchar(255) not null, "application_type" text not null default \'web\', "client_name" varchar(255) not null, "client_id" varchar(255) not null, "client_secret" varchar(255) not null, "client_uri" varchar(255) null, "contacts" jsonb null, "default_acr_values" jsonb null, "default_max_age" int null, "jwks" jsonb not null, "grant_types" text[] not null default \'{authorization_code}\', "id_token_signed_response_alg" text null, "initiate_login_uri" varchar(255) null, "jwks_uri" varchar(255) null, "logo_uri" varchar(255) null, "policy_uri" varchar(255) null, "post_logout_redirect_uris" text[] not null default \'{}\', "redirect_uris" text[] not null, "require_auth_time" boolean not null default false, "response_types" text[] not null default \'{code}\', "scopes" text[] not null default \'{openid}\', "sector_identifier_uri" varchar(255) null, "subject_type" text null, "token_endpoint_auth_method" text null, "tos_uri" varchar(255) null, "user_info_signed_response_alg" text null, constraint "client_metadata_pkey" primary key ("_id"));');

    this.addSql('alter table "client_metadata" add constraint "client_metadata_customer__id_foreign" foreign key ("customer__id") references "customer" ("_id") on update cascade;');

    this.addSql('alter table "client" drop constraint "client_customer__id_foreign";');

    this.addSql('alter table "account" drop constraint "account_customer__id_foreign";');

    this.addSql('alter table "client" drop column "data";');
    this.addSql('alter table "client" drop column "application_type";');
    this.addSql('alter table "client" drop column "client_name";');
    this.addSql('alter table "client" drop column "client_id";');
    this.addSql('alter table "client" drop column "client_secret";');
    this.addSql('alter table "client" drop column "client_uri";');
    this.addSql('alter table "client" drop column "contacts";');
    this.addSql('alter table "client" drop column "default_acr_values";');
    this.addSql('alter table "client" drop column "default_max_age";');
    this.addSql('alter table "client" drop column "jwks";');
    this.addSql('alter table "client" drop column "grant_types";');
    this.addSql('alter table "client" drop column "id_token_signed_response_alg";');
    this.addSql('alter table "client" drop column "initiate_login_uri";');
    this.addSql('alter table "client" drop column "jwks_uri";');
    this.addSql('alter table "client" drop column "logo_uri";');
    this.addSql('alter table "client" drop column "policy_uri";');
    this.addSql('alter table "client" drop column "post_logout_redirect_uris";');
    this.addSql('alter table "client" drop column "redirect_uris";');
    this.addSql('alter table "client" drop column "require_auth_time";');
    this.addSql('alter table "client" drop column "response_types";');
    this.addSql('alter table "client" drop column "scopes";');
    this.addSql('alter table "client" drop column "sector_identifier_uri";');
    this.addSql('alter table "client" drop column "subject_type";');
    this.addSql('alter table "client" drop column "token_endpoint_auth_method";');
    this.addSql('alter table "client" drop column "tos_uri";');
    this.addSql('alter table "client" drop column "user_info_signed_response_alg";');
    this.addSql('alter table "client" rename column "customer__id" to "data__id";');
    this.addSql('alter table "client" add constraint "client_data__id_foreign" foreign key ("data__id") references "client_metadata" ("_id") on update cascade;');
    this.addSql('alter table "client" add constraint "client_data__id_unique" unique ("data__id");');

    this.addSql('alter table "account" drop column "customer__id";');
  }

}
exports.Migration20231218063411 = Migration20231218063411;
