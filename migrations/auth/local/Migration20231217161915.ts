import { Migration } from '@mikro-orm/migrations';

export class Migration20231217161915 extends Migration {

  async up(): Promise<void> {
    this.addSql('alter table "token_data" alter column "kind" type varchar(255) using ("kind"::varchar(255));');
  }

  async down(): Promise<void> {
    this.addSql('alter table "token_data" alter column "kind" type varchar using ("kind"::varchar);');
  }

}
