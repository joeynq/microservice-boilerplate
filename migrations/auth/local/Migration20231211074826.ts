import { Migration } from '@mikro-orm/migrations';

export class Migration20231211074826 extends Migration {

  async up(): Promise<void> {
    this.addSql('create table "authorization_code" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "expires_at" timestamptz null, "consumed_at" timestamptz null, "grant_id" varchar(255) null, "data" jsonb null, constraint "authorization_code_pkey" primary key ("_id"));');

    this.addSql('create table "client_credentials" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "expires_at" timestamptz null, "consumed_at" timestamptz null, "data" jsonb null, constraint "client_credentials_pkey" primary key ("_id"));');

    this.addSql('create table "customer" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "name" varchar(255) not null, constraint "customer_pkey" primary key ("_id"));');

    this.addSql('create table "client_metadata" ("_id" varchar(255) not null, "customer__id" varchar(255) not null, "application_type" text check ("application_type" in (\'web\', \'native\')) not null default \'web\', "client_name" varchar(255) not null, "client_id" varchar(255) not null, "client_secret" varchar(255) not null, "client_uri" varchar(255) null, "contacts" jsonb null, "default_acr_values" jsonb null, "default_max_age" int null, "jwks" jsonb not null, "grant_types" text[] not null default \'{authorization_code}\', "id_token_signed_response_alg" text check ("id_token_signed_response_alg" in (\'RS256\', \'RS384\', \'RS512\', \'PS256\', \'PS384\', \'PS512\', \'ES256\', \'ES256K\', \'ES384\', \'ES512\', \'EdDSA\', \'HS256\', \'HS384\', \'HS512\', \'none\')) null, "initiate_login_uri" varchar(255) null, "jwks_uri" varchar(255) null, "logo_uri" varchar(255) null, "policy_uri" varchar(255) null, "post_logout_redirect_uris" text[] not null default \'{}\', "redirect_uris" text[] not null, "require_auth_time" boolean not null default false, "response_types" text[] not null default \'{code}\', "scopes" text[] not null default \'{openid}\', "sector_identifier_uri" varchar(255) null, "subject_type" text check ("subject_type" in (\'public\', \'pairwise\')) null, "token_endpoint_auth_method" text check ("token_endpoint_auth_method" in (\'client_secret_basic\', \'client_secret_post\', \'client_secret_jwt\', \'private_key_jwt\', \'tls_client_auth\', \'self_signed_tls_client_auth\', \'none\')) null, "tos_uri" varchar(255) null, "user_info_signed_response_alg" text check ("user_info_signed_response_alg" in (\'RS256\', \'RS384\', \'RS512\', \'PS256\', \'PS384\', \'PS512\', \'ES256\', \'ES256K\', \'ES384\', \'ES512\', \'EdDSA\', \'HS256\', \'HS384\', \'HS512\', \'none\')) null, constraint "client_metadata_pkey" primary key ("_id"));');

    this.addSql('create table "client" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "expires_at" timestamptz null, "consumed_at" timestamptz null, "data__id" varchar(255) not null, constraint "client_pkey" primary key ("_id"));');
    this.addSql('alter table "client" add constraint "client_data__id_unique" unique ("data__id");');

    this.addSql('create table "interaction_data" ("_id" varchar(255) not null, "jti" varchar(255) not null, "exp" int not null, "iat" int not null, "kind" varchar(255) not null, "uid" varchar(255) not null, "return_to" varchar(255) not null, "params" varchar(255) not null, "session" varchar(255) null, "last_submission" varchar(255) null, "signed" text[] null, "result" varchar(255) null, constraint "interaction_data_pkey" primary key ("_id"));');

    this.addSql('create table "interaction" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "expires_at" timestamptz null, "consumed_at" timestamptz null, "data__id" varchar(255) not null, constraint "interaction_pkey" primary key ("_id"));');
    this.addSql('alter table "interaction" add constraint "interaction_data__id_unique" unique ("data__id");');

    this.addSql('create table "profile" ("_id" varchar(255) not null, "given_name" varchar(255) null, "family_name" varchar(255) null, "profile_picture" varchar(255) null, "locale" varchar(5) null, constraint "profile_pkey" primary key ("_id"));');

    this.addSql('create table "account" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "password" varchar(255) not null, "primary_email" varchar(255) not null, "email_verified" boolean not null default false, "phone_number" varchar(16) null, "phone_number_verified" boolean not null default false, "country_code" varchar(2) null, "profile__id" varchar(255) not null, constraint "account_pkey" primary key ("_id"));');
    this.addSql('alter table "account" add constraint "account_primary_email_unique" unique ("primary_email");');
    this.addSql('alter table "account" add constraint "account_profile__id_unique" unique ("profile__id");');

    this.addSql('create table "replay_detection_data" ("_id" varchar(255) not null, "jti" varchar(255) not null, "exp" int not null, "iat" int not null, "kind" varchar(255) not null, constraint "replay_detection_data_pkey" primary key ("_id"));');

    this.addSql('create table "replay_detection" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "data__id" varchar(255) not null, "expires_at" timestamptz null, "consumed_at" timestamptz null, constraint "replay_detection_pkey" primary key ("_id"));');
    this.addSql('alter table "replay_detection" add constraint "replay_detection_data__id_unique" unique ("data__id");');

    this.addSql('create table "session_data" ("_id" varchar(255) not null, "jti" varchar(255) not null, "exp" int not null, "iat" int not null, "kind" varchar(255) not null, "uid" varchar(255) not null, "account__id" varchar(255) not null, "authorizations" varchar(255) null, "login_ts" int not null, "acr" varchar(255) not null, "amr" text[] not null, "transient" boolean not null, "state" varchar(255) not null, constraint "session_data_pkey" primary key ("_id"));');

    this.addSql('create table "session" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "expires_at" timestamptz null, "consumed_at" timestamptz null, "data__id" varchar(255) not null, "uid" varchar(255) not null, constraint "session_pkey" primary key ("_id"));');
    this.addSql('alter table "session" add constraint "session_data__id_unique" unique ("data__id");');

    this.addSql('create table "token_data" ("_id" varchar(255) not null, "jti" varchar(255) not null, "exp" int not null, "iat" int not null, "format" varchar(255) not null, "account__id" varchar(255) not null, "client__id" varchar(255) not null, "aud" text[] not null, "auth_time" int not null, "claims" varchar(255) not null, "expires_with_session" boolean not null, "grant_id" varchar(255) not null, "extra" varchar(255) null, "code_challenge" varchar(255) null, "code_challenge_method" varchar(255) null, "session_uid" varchar(255) null, "nonce" varchar(255) null, "redirect_uri" varchar(255) null, "acr" varchar(255) null, "amr" text[] null, "scope" varchar(255) null, "sid" varchar(255) not null, "x5t#s256" varchar(255) null, "jkt" varchar(255) null, "error_description" varchar(255) null, "params" varchar(255) null, "user_code" varchar(255) null, "device_info" varchar(255) null, "in_flight" boolean null, "error" varchar(255) null, "request" varchar(255) null, "rotations" int null, "iiat" int null, "kind" varchar(255) null, "gty" varchar(255) null, "policies" text[] null, constraint "token_data_pkey" primary key ("_id"));');
    this.addSql('create index "token_data_kind_index" on "token_data" ("kind");');

    this.addSql('create table "registration_access_token" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "expires_at" timestamptz null, "consumed_at" timestamptz null, "data__id" varchar(255) not null, constraint "registration_access_token_pkey" primary key ("_id"));');
    this.addSql('alter table "registration_access_token" add constraint "registration_access_token_data__id_unique" unique ("data__id");');

    this.addSql('create table "refresh_token" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "expires_at" timestamptz null, "consumed_at" timestamptz null, "grant_id" varchar(255) null, "data__id" varchar(255) not null, constraint "refresh_token_pkey" primary key ("_id"));');
    this.addSql('alter table "refresh_token" add constraint "refresh_token_data__id_unique" unique ("data__id");');

    this.addSql('create table "pushed_authorization_request" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "expires_at" timestamptz null, "consumed_at" timestamptz null, "data__id" varchar(255) not null, constraint "pushed_authorization_request_pkey" primary key ("_id"));');
    this.addSql('alter table "pushed_authorization_request" add constraint "pushed_authorization_request_data__id_unique" unique ("data__id");');

    this.addSql('create table "initial_access_token" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "expires_at" timestamptz null, "consumed_at" timestamptz null, "data__id" varchar(255) not null, constraint "initial_access_token_pkey" primary key ("_id"));');
    this.addSql('alter table "initial_access_token" add constraint "initial_access_token_data__id_unique" unique ("data__id");');

    this.addSql('create table "device_code" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "expires_at" timestamptz null, "consumed_at" timestamptz null, "grant_id" varchar(255) null, "data__id" varchar(255) not null, "user_code" varchar(255) null, constraint "device_code_pkey" primary key ("_id"));');
    this.addSql('alter table "device_code" add constraint "device_code_data__id_unique" unique ("data__id");');

    this.addSql('create table "access_token" ("_id" varchar(255) not null, "created_by" varchar(255) null, "updated_by" varchar(255) null, "is_deleted" boolean not null default false, "date_create" timestamptz not null, "date_update" timestamptz null, "expires_at" timestamptz null, "consumed_at" timestamptz null, "grant_id" varchar(255) null, "data__id" varchar(255) not null, constraint "access_token_pkey" primary key ("_id"));');
    this.addSql('alter table "access_token" add constraint "access_token_data__id_unique" unique ("data__id");');

    this.addSql('alter table "client_metadata" add constraint "client_metadata_customer__id_foreign" foreign key ("customer__id") references "customer" ("_id") on update cascade;');

    this.addSql('alter table "client" add constraint "client_data__id_foreign" foreign key ("data__id") references "client_metadata" ("_id") on update cascade;');

    this.addSql('alter table "interaction" add constraint "interaction_data__id_foreign" foreign key ("data__id") references "interaction_data" ("_id") on update cascade;');

    this.addSql('alter table "account" add constraint "account_profile__id_foreign" foreign key ("profile__id") references "profile" ("_id") on update cascade;');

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
  }

  async down(): Promise<void> {
    this.addSql('alter table "client_metadata" drop constraint "client_metadata_customer__id_foreign";');

    this.addSql('alter table "client" drop constraint "client_data__id_foreign";');

    this.addSql('alter table "token_data" drop constraint "token_data_client__id_foreign";');

    this.addSql('alter table "interaction" drop constraint "interaction_data__id_foreign";');

    this.addSql('alter table "account" drop constraint "account_profile__id_foreign";');

    this.addSql('alter table "session_data" drop constraint "session_data_account__id_foreign";');

    this.addSql('alter table "token_data" drop constraint "token_data_account__id_foreign";');

    this.addSql('alter table "replay_detection" drop constraint "replay_detection_data__id_foreign";');

    this.addSql('alter table "session" drop constraint "session_data__id_foreign";');

    this.addSql('alter table "registration_access_token" drop constraint "registration_access_token_data__id_foreign";');

    this.addSql('alter table "refresh_token" drop constraint "refresh_token_data__id_foreign";');

    this.addSql('alter table "pushed_authorization_request" drop constraint "pushed_authorization_request_data__id_foreign";');

    this.addSql('alter table "initial_access_token" drop constraint "initial_access_token_data__id_foreign";');

    this.addSql('alter table "device_code" drop constraint "device_code_data__id_foreign";');

    this.addSql('alter table "access_token" drop constraint "access_token_data__id_foreign";');

    this.addSql('drop table if exists "authorization_code" cascade;');

    this.addSql('drop table if exists "client_credentials" cascade;');

    this.addSql('drop table if exists "customer" cascade;');

    this.addSql('drop table if exists "client_metadata" cascade;');

    this.addSql('drop table if exists "client" cascade;');

    this.addSql('drop table if exists "interaction_data" cascade;');

    this.addSql('drop table if exists "interaction" cascade;');

    this.addSql('drop table if exists "profile" cascade;');

    this.addSql('drop table if exists "account" cascade;');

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
  }

}
