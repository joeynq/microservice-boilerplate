import { WipException } from "./WipException";

export class MembershipExists extends WipException {
  errCode = "duplicate_membership";

  constructor(
    protected projectId: string,
    protected memberId: string,
    protected reason?: string,
  ) {
    super(
      `Member ${memberId} already exists in project ${projectId}, ${reason}`,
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
