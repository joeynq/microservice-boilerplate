import { ProjectService } from "@sdk/wip";
import { gqlClient } from "~/config/gqlClient.js";
import { oidcStorageService } from "./oidc-storage.service.js";

export const projectService = new ProjectService(gqlClient, (action) => {
  console.log("action", action);
  return action({
    Authorization: `Bearer ${oidcStorageService.getAccessToken()}`,
  });
});
