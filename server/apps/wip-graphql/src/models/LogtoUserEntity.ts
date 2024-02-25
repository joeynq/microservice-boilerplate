import {
  AdditionalProperties,
  Any,
  CollectionOf,
  Email,
  Optional,
  Required,
  Url,
} from "@tsed/schema";
import { LogtoIdentityEntity } from "./LogtoIdentityEntity";

export class LogtoUserEntity {
  @Required()
  id: string;

  @Optional()
  username?: string;

  @Optional()
  @Email()
  primaryEmail?: string;

  @Optional()
  primaryPhone?: string;

  @Optional()
  name?: string;

  @Optional()
  @Url()
  avatar?: string;

  @AdditionalProperties(Any)
  customData: Record<string, any>;

  @CollectionOf(LogtoIdentityEntity)
  identities: Map<string, LogtoIdentityEntity>;

  @Required()
  lastSignInAt: string;

  @Required()
  createdAt: string;

  @Optional()
  applicationId?: string;

  @Optional()
  isSuspended?: boolean;
}
