import { IService } from "@domain/shared";
import { Member, Membership, Project } from "../entities";

export interface IMembershipService extends IService<Membership> {
  getByProject(projectId: string): Promise<Membership[]>;
  addMemberAsOwner(member: Member, project: Project): Promise<Membership>;
  inviteMemberToProject(
    member: Member,
    project: Project,
    isLead?: boolean,
  ): Promise<Membership>;
  activateMembership(member: Member, project: Project): Promise<Membership>;
  deactivateMembership(member: Member, project: Project): Promise<Membership>;
  changeMembershipLead(
    member: Member,
    project: Project,
    isLead: boolean,
  ): Promise<Membership>;
}

export const IMembershipService: unique symbol = Symbol("IMembershipService");
