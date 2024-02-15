import { WipException } from "./WipException";

export class InvalidMembership extends WipException {
  errCode = "invalid_membership";

  constructor(
    protected projectId: string,
    protected memberId: string,
    protected reason?: string,
  ) {
    super(
      `Member ${memberId} is not a member of project ${projectId}, ${reason}`,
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
