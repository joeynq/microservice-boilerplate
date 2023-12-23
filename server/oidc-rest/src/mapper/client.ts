import { Client } from "@domain/oidc/entities";
import { getMapper } from "@module/infra";
import { ClientDTO } from "src/dto";

export const clientToDto = getMapper(Client, ClientDTO);
