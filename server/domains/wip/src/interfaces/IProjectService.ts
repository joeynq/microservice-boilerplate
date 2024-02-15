import { IService } from "@domain/shared";
import { RequiredEntityData } from "@mikro-orm/core";
import { Project, ProjectSetting } from "../entities";

export interface IProjectService extends IService<Project> {
  getByMemberId(memberId: string): Promise<Project[]>;
  getByOwnerId(ownerId: string): Promise<Project[]>;
  createProject(name: string, ownerId: string): Promise<Project>;
  updateSettings(
    project: Project,
    settings: RequiredEntityData<ProjectSetting>,
  ): Promise<Project>;
}

export const IProjectService: unique symbol = Symbol("IProjectService");
