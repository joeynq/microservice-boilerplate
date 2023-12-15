import { Email, Required } from "@tsed/schema";

export class LoginPayload {
  @Email()
  email: string;

  @Required()
  password: string;
}
