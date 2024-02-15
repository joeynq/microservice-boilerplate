import { Email, Property } from "@tsed/schema";

export class AccountSummary {
  @Property()
  id: string;

  @Property()
  @Email()
  email: string;
}
