import { OidcException } from "./OidcException";

export class InvalidProfileProperty extends OidcException {
  errCode = "invalid_profile_property";
  constructor(
    protected email: string,
    protected propertyName: string,
  ) {
    super(`Account: ${email} has invalid profile property: ${propertyName}!`);
  }

  toJSON() {
    return {
      ...super.toJSON(),
      email: this.email,
      propertyName: this.propertyName,
    };
  }
}
