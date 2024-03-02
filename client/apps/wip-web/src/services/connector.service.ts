import { ConnectorService } from "@sdk/wip";
import { gqlClient } from "~/config/gqlClient.js";
import { oidcStorageService } from "./oidc-storage.service.js";

export const connectorService = new ConnectorService(gqlClient, (action) => {
  return action({
    Authorization: `Bearer ${oidcStorageService.getAccessToken()}`,
  });
});
