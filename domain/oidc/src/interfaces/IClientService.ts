import { IService } from "@domain/shared";
import { Client } from "../entities";

export interface IClientService extends IService<Client> {
  getAll(): Promise<Client[]>;
}

export const IClientService: unique symbol = Symbol("IClientService");
