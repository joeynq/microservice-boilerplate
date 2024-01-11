import { OidcException } from "./OidcException";

export class EmailExistsException extends OidcException {
  errCode = "email_exists";

  constructor(protected email: string) {
    super(`Email: ${email} already exists!`);
  }

  toJSON() {
    return {
      ...super.toJSON(),
      email: this.email,
    };
  }
}
