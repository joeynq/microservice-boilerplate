import { Resource } from "@domain/oidc/entities";
import { AutoMapper } from "@module/infra";
import { ResourceDTO } from "../dto/models/ResourceDTO";

export const resourceToDto = new AutoMapper(Resource, ResourceDTO).ensure();
