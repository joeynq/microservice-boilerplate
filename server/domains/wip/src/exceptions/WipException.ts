import { DomainException } from "@domain/shared";

export abstract class WipException extends DomainException {
  abstract errCode: string;
  domain = "Wip";
}
