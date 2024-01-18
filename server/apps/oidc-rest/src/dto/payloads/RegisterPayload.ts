import { AdditionalProperties, Email, Optional, Required } from "@tsed/schema";

@AdditionalProperties(true)
export class Profile {
  [key: string]: any;
}

export class RegisterPayload {
  @Email()
  email: string;

  @Required()
  password: string;

  @Optional()
  profile?: Profile;
}
