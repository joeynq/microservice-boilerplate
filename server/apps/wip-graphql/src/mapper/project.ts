import { AutoMapper } from "@module/infra";
import { Project as ProjectEntity, Membership } from "@domain/wip/entities";
import { Project, ProjectMember } from "../typedefs/object-types";

export const projectMapper = new AutoMapper(ProjectEntity, Project);

export const projectMemberMapper = new AutoMapper(Membership, ProjectMember);
