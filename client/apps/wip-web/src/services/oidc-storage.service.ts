import { OidcStorageService } from "@ui/auth";
import { InMemoryWebStorage } from "oidc-client-ts";
import oidcConfig from "../config/oidc.config.js";

export const oidcStorageService = new OidcStorageService(
  oidcConfig,
  typeof window === "undefined"
    ? new InMemoryWebStorage()
    : window.localStorage,
);
