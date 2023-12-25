import { OidcException } from "./OidcException";

export class EmailExistsException extends OidcException {
  errCode = "EMAIL_EXISTS";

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
