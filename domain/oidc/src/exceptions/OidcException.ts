import { DomainException } from "@domain/shared";

export abstract class OidcException extends DomainException {
  abstract errCode: string;
  domain = "Oidc";
}
