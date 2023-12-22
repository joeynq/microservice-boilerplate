import { Account, createAccountMapper } from "../dto";

export const accountToDto = createAccountMapper(Account);
