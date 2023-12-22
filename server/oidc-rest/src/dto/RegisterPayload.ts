import { Email, Required } from "@tsed/schema";

export class RegisterPayload {
  @Email()
  email: string;

  @Required()
  password: string;
}
