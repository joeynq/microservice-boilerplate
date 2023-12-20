'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
const { Migration } = require('@mikro-orm/migrations');

class Migration20231218044025 extends Migration {

  async up() {
    this.addSql('alter table "client_metadata" alter column "application_type" type text using ("application_type"::text);');
    this.addSql('alter table "client_metadata" alter column "id_token_signed_response_alg" type text using ("id_token_signed_response_alg"::text);');
    this.addSql('alter table "client_metadata" alter column "subject_type" type text using ("subject_type"::text);');
    this.addSql('alter table "client_metadata" alter column "token_endpoint_auth_method" type text using ("token_endpoint_auth_method"::text);');
    this.addSql('alter table "client_metadata" alter column "user_info_signed_response_alg" type text using ("user_info_signed_response_alg"::text);');

    this.addSql('alter table "token_data" alter column "kind" type text using ("kind"::text);');
  }

  async down() {
    this.addSql('alter table "client_metadata" alter column "application_type" type text using ("application_type"::text);');
    this.addSql('alter table "client_metadata" alter column "id_token_signed_response_alg" type text using ("id_token_signed_response_alg"::text);');
    this.addSql('alter table "client_metadata" alter column "subject_type" type text using ("subject_type"::text);');
    this.addSql('alter table "client_metadata" alter column "token_endpoint_auth_method" type text using ("token_endpoint_auth_method"::text);');
    this.addSql('alter table "client_metadata" alter column "user_info_signed_response_alg" type text using ("user_info_signed_response_alg"::text);');

    this.addSql('alter table "token_data" alter column "kind" type text using ("kind"::text);');
  }

}
exports.Migration20231218044025 = Migration20231218044025;
