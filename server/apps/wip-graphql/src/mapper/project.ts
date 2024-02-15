import { AutoMapper } from "@module/infra";
import { Project as ProjectEntity } from "@domain/wip/entities";
import { Project } from "../typedefs/object-types";

export const projectMapper = new AutoMapper(ProjectEntity, Project);
