import { MemberService } from "@sdk/wip";
import { GraphQLClient } from "graphql-request";
import { oidcStorageService } from "./oidc-storage.service.js";

const client = new GraphQLClient("http://localhost:8080/graphql");

export const memberService = new MemberService(client);
memberService.setToken(oidcStorageService.getAccessToken()!);
