import { OidcException } from "./OidcException";

export class InvalidCustomerException extends OidcException {
  errCode = "invalid_customer_property";
  constructor(
    protected customerId: string,
  ) {
    super(`Customer: ${customerId} is invalid!`);
  }

  toJSON() {
    return {
      ...super.toJSON(),
      customerId: this.customerId,
    };
  }
}
