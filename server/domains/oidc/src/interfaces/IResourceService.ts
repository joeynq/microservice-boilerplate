import { IService } from "@domain/shared";
import { Resource } from "../entities";
import { ResourceCreatePayload } from "../dto";

export interface IResourceService extends IService<Resource> {
  create(payload: ResourceCreatePayload): Promise<Resource>;
}

export const IResourceService: unique symbol = Symbol("IResourceService");
