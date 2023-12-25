import { Client } from "@domain/oidc/entities";
import { AutoMapper } from "@module/infra";
import { ClientDTO } from "../dto";

export const clientToDto = new AutoMapper(Client, ClientDTO).ensure();
