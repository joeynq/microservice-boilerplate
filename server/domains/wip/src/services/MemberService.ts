import { BaseService } from "@domain/shared";
import { Member } from "../entities";
import { IMemberService } from "../interfaces";
import {
  EntityManager,
  EntityName,
  EntityRepository,
  wrap,
} from "@mikro-orm/core";
import { MemberData } from "../dto";

export class MemberService
  extends BaseService<Member>
  implements IMemberService
{
  entityName: EntityName<Member> = Member;
  private repository: EntityRepository<Member>;

  init(em: EntityManager) {
    super.init(em);
    this.repository = this.em.getRepository(this.entityName);
  }

  async createMember(data: MemberData): Promise<Member> {
    const member = this.createEntity(data);
    await this.saveEntities(member);
    return member;
  }

  async updateMember(
    member: Member,
    data: Omit<Partial<MemberData>, "email" | "identifier">,
  ): Promise<Member> {
    wrap(member).assign(data);
    await this.saveEntities(member);
    return member;
  }

  async getById(id: string): Promise<Member | null> {
    return this.repository.findOne({ identifier: id });
  }

  async getByEmail(email: string): Promise<Member | null> {
    return this.repository.findOne({ email });
  }

  async getProjectMembers(projectId: string): Promise<Member[]> {
    return this.repository.find({
      projectMemberships: {
        project: projectId,
      },
    });
  }

  async getProjectLead(projectId: string): Promise<Member | null> {
    return this.repository.findOne({
      projectMemberships: {
        project: projectId,
        isLead: true,
      },
    });
  }

  async getProjectOwner(projectId: string): Promise<Member | null> {
    return this.repository.findOne({
      projectMemberships: {
        project: projectId,
        isOwner: true,
      },
    });
  }
}
