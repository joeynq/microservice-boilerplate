import { Email, Required } from "@tsed/schema";

export class LoginPayload {
  @Email()
  @Required()
  email: string;

  @Required()
  password: string;
}
