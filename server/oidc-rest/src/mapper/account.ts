import { Account } from "@domain/oidc/entities";
import { getMapper } from "@module/infra";
import { AccountDTO } from "../dto";

export const accountToDto = getMapper(Account, AccountDTO);
