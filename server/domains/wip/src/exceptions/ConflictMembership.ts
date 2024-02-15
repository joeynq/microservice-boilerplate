import { WipException } from "./WipException";

export class ConflictMembership extends WipException {
  errCode = "conflict_membership";

  constructor(
    protected projectId: string,
    protected memberId: string,
    protected reason?: string,
  ) {
    super(
      `Member ${memberId} already has this role in project ${projectId}, ${reason}`,
    );
  }

  toJSON() {
    return {
      ...super.toJSON(),
      projectId: this.projectId,
      memberId: this.memberId,
      reason: this.reason,
    };
  }
}
