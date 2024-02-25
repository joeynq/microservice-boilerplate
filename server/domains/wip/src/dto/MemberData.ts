import { MemberPosition } from "../value-objects/enums";

export interface MemberData {
  identifier: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  position?: MemberPosition;
}
