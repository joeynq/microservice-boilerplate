import { IService } from "@domain/shared";
import { Client } from "../entities";

export interface IClientService extends IService<Client> {
  getAll(): Promise<Client[]>;
  getByClientId(clientId: string): Promise<Client | null>;
  getByIdentifier(identifier: string): Promise<Client | null>;
}

export const IClientService: unique symbol = Symbol("IClientService");
