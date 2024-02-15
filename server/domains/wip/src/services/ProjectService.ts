import { BaseService } from "@domain/shared";
import {
  EntityDTO,
  EntityManager,
  EntityName,
  EntityRepository,
  wrap,
} from "@mikro-orm/core";
import { Project, ProjectSetting } from "../entities";
import { IProjectService } from "../interfaces";
import { MembershipStatus } from "../value-objects/enums";

export class ProjectService
  extends BaseService<Project>
  implements IProjectService
{
  entityName: EntityName<Project> = Project;
  private repository: EntityRepository<Project>;

  init(em: EntityManager) {
    super.init(em);
    this.repository = this.em.getRepository(this.entityName);
  }

  async getByMemberId(memberId: string): Promise<Project[]> {
    return this.repository.find({
      memberships: {
        member: {
          identifier: memberId,
        },
        membership: { $ne: MembershipStatus.Inactive },
      },
    });
  }

  async getByOwnerId(ownerId: string): Promise<Project[]> {
    return this.repository.find({
      memberships: {
        member: {
          identifier: ownerId,
        },
        isOwner: true,
      },
    });
  }

  async createProject(name: string, ownerId: string): Promise<Project> {
    const project = this.createEntity({
      name,
      memberships: [
        {
          member: {
            identifier: ownerId,
          },
          isOwner: true,
          isLead: true,
        },
      ],
    });

    await this.saveEntities(project);

    return project;
  }

  async updateSettings(
    project: Project,
    settings: EntityDTO<ProjectSetting>,
  ): Promise<Project> {
    wrap(project).assign({ settings });
    await this.saveEntities(project);
    return project;
  }
}
