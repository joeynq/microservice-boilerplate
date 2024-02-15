import { IService } from "@domain/shared";
import { Member } from "../entities";
import { MemberData } from "../dto";

export interface IMemberService extends IService<Member> {
  createMember(data: MemberData): Promise<Member>;
  updateMember(
    member: Member,
    data: Omit<Partial<MemberData>, "email" | "identifier">,
  ): Promise<Member>;
  getByEmail(email: string): Promise<Member | null>;
  getProjectMembers(projectId: string): Promise<Member[]>;
  getProjectLead(projectId: string): Promise<Member | null>;
  getProjectOwner(projectId: string): Promise<Member | null>;
}

export const IMemberService: unique symbol = Symbol("IMemberService");
