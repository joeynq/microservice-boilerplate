import { InMemoryWebStorage, WebStorageStateStore } from "oidc-client-ts";
import { AuthProviderNoUserManagerProps } from "react-oidc-context";

const configuration: AuthProviderNoUserManagerProps = {
  client_id: import.meta.env.VITE_CLIENT_ID,
  redirect_uri: import.meta.env.VITE_REDIRECT_URI,
  silent_redirect_uri: import.meta.env.VITE_REDIRECT_URI,
  scope: "openid profile email offline_access wip-api",
  authority: import.meta.env.VITE_AUTHORITY,
  resource: [import.meta.env.VITE_WIP_API_URL],
  extraTokenParams: {
    resource: import.meta.env.VITE_WIP_API_URL,
  },
  automaticSilentRenew: false,
  userStore: new WebStorageStateStore({
    store:
      typeof window !== "undefined"
        ? window.localStorage
        : new InMemoryWebStorage(),
  }),
};

export default configuration;
