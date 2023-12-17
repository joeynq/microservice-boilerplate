import { AdapterModel } from "@tsed/adapters";
import {
  AdditionalProperties,
  Email,
  Hidden,
  Name,
  Property,
} from "@tsed/schema";

@AdditionalProperties(true)
export class Account implements AdapterModel {
  @Name("id")
  _id: string;

  @Email()
  email: string;

  @Property()
  @Name("email_verified")
  emailVerified: boolean;

  @Hidden()
  password: string;

  [key: string]: unknown;

  get accountId() {
    return this._id;
  }

  async claims() {
    return {
      sub: this._id,
      email: this.email,
      email_verified: this.emailVerified,
    };
  }
}
