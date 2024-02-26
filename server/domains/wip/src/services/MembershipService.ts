import { BaseService } from "@domain/shared";
import {
  EntityManager,
  EntityName,
  EntityRepository,
  wrap,
} from "@mikro-orm/core";
import { ensure } from "@shared/utils";
import { Member, Membership, Project } from "../entities";
import {
  ConflictMembership,
  InvalidMembership,
  MembershipExists,
} from "../exceptions";
import { IMembershipService } from "../interfaces";
import { MembershipStatus } from "../value-objects/enums";

export class MembershipService
  extends BaseService<Membership>
  implements IMembershipService
{
  entityName: EntityName<Membership> = Membership;
  private repository: EntityRepository<Membership>;

  init(em: EntityManager) {
    super.init(em);
    this.repository = this.em.getRepository(this.entityName);
  }

  getByProject(projectId: string): Promise<Membership[]> {
    return this.repository.find(
      { project: projectId },
      { populate: ["member"] },
    );
  }

  addMemberAsOwner(member: Member, project: Project): Promise<Membership> {
    return this.addMemberAs(member, project, true, true);
  }

  inviteMemberToProject(
    member: Member,
    project: Project,
    isLead: boolean = false,
  ): Promise<Membership> {
    return this.addMemberAs(member, project, isLead, false);
  }

  activateMembership(member: Member, project: Project): Promise<Membership> {
    return this.updateMembership(member, project, MembershipStatus.Active);
  }

  deactivateMembership(member: Member, project: Project): Promise<Membership> {
    return this.updateMembership(member, project, MembershipStatus.Inactive);
  }

  async changeMembershipLead(
    member: Member,
    project: Project,
    isLead: boolean,
  ): Promise<Membership> {
    const entity = await this.findMembership(member, project);
    ensure(entity, new InvalidMembership(member._id, project._id));
    ensure(
      entity.membership !== MembershipStatus.Inactive,
      new InvalidMembership(member._id, project._id),
    );

    if (entity.isLead === isLead) {
      throw new ConflictMembership(member._id, project._id);
    }

    if (isLead) {
      const currentLead = await this.repository.findOneOrFail({
        project: project._id,
        isLead: true,
      });
      wrap(currentLead).assign({ isLead: false });
      this.em.persist(currentLead);
    }

    wrap(entity).assign({ isLead });
    this.em.persist(entity);

    await this.em.flush();

    return entity;
  }

  private async findMembership(
    member: Member,
    project: Project,
  ): Promise<Membership | null> {
    return this.repository.findOneOrFail({
      member: member._id,
      project: project._id,
    });
  }

  private async addMemberAs(
    member: Member,
    project: Project,
    isLead: boolean,
    isOwner: boolean,
  ) {
    const membership = await this.findMembership(member, project);

    if (membership) {
      ensure(
        membership.membership === MembershipStatus.Inactive,
        new MembershipExists(project._id, member._id, "Already exists"),
      );

      wrap(membership).assign({
        isLead,
        isOwner,
        membership: isOwner
          ? MembershipStatus.Active
          : MembershipStatus.Invited,
      });
      await this.saveEntities(membership);

      return membership;
    }

    const newMembership = this.createEntity({
      member,
      project,
      isLead,
      isOwner,
      membership: isOwner ? MembershipStatus.Active : MembershipStatus.Invited,
    });

    await this.saveEntities(newMembership);

    return newMembership;
  }

  private async updateMembership(
    member: Member,
    project: Project,
    membership: MembershipStatus,
  ) {
    const entity = await this.findMembership(member, project);
    ensure(entity, new InvalidMembership(member._id, project._id));
    ensure(
      entity.membership !== membership,
      new ConflictMembership(member._id, project._id),
    );

    wrap(entity).assign({ membership });
    await this.saveEntities(entity);

    return entity;
  }
}
