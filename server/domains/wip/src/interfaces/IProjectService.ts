import { IService } from "@domain/shared";
import { RequiredEntityData } from "@mikro-orm/core";
import { Project, ProjectSetting } from "../entities";
import { ProjectData } from "../dto";

export interface IProjectService extends IService<Project> {
  getByMemberId(memberId: string): Promise<Project[]>;
  getByOwnerId(ownerId: string): Promise<Project[]>;
  createProject(data: ProjectData): Promise<Project>;
  updateSettings(
    project: Project,
    settings: RequiredEntityData<ProjectSetting>,
  ): Promise<Project>;
}

export const IProjectService: unique symbol = Symbol("IProjectService");
