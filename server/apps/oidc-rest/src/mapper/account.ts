import { Account } from "@domain/oidc/entities";
import { AutoMapper } from "@module/infra";
import { AccountDTO } from "../dto/models";

export const accountToDto = new AutoMapper(Account, AccountDTO).ensure();
