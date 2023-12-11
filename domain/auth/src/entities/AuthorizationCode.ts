import { Entity } from "@mikro-orm/core";
import { Grantable } from "./Grantable";

@Entity()
export class AuthorizationCode extends Grantable {}
