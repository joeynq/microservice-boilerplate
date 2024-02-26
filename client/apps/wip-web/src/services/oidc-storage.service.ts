import { InMemoryWebStorage, User } from "oidc-client-ts";
import { AuthProviderNoUserManagerProps } from "react-oidc-context";
import oidcConfig from "../config/oidc.config.js";

class OidcStorageService {
  constructor(
    protected conf: AuthProviderNoUserManagerProps,
    protected storage: Storage = window.localStorage,
  ) {}

  getUser() {
    const oidcStorage = this.storage.getItem(
      `oidc.user:${this.conf.authority}:${this.conf.client_id}`,
    );
    if (!oidcStorage) {
      return null;
    }

    return User.fromStorageString(oidcStorage);
  }

  getAccessToken() {
    return this.getUser()?.access_token;
  }
}

export const oidcStorageService = new OidcStorageService(
  oidcConfig,
  typeof window === "undefined"
    ? new InMemoryWebStorage()
    : window.localStorage,
);
