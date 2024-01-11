import { Client } from "@domain/oidc/entities";
import { AutoMapper } from "@module/infra";
import { ClientDTO } from "../dto/models";

export const clientToDto = new AutoMapper(Client, ClientDTO).ensure();
