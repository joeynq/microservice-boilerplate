import { MemberService } from "@sdk/wip";
import { gqlClient } from "~/config/gqlClient.js";
import { oidcStorageService } from "./oidc-storage.service.js";

export const memberService = new MemberService(gqlClient, (action) => {
  return action({
    Authorization: `Bearer ${oidcStorageService.getAccessToken()}`,
  });
});
