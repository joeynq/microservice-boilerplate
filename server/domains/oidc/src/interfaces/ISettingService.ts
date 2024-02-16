import { IService } from "@domain/shared";
import { Loaded } from "@mikro-orm/core";
import { Setting } from "../entities";

export interface ISettingService extends IService<Setting> {
  getAll(): Promise<Loaded<Setting>[]>;
  getByName(name: string): Promise<Loaded<Setting> | null>;
}

export const ISettingService: unique symbol = Symbol("ISettingService");
