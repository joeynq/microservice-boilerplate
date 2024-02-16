import { WebStorageStateStore } from "oidc-client-ts";
import { AuthProviderProps } from "react-oidc-context";

const configuration: AuthProviderProps = {
  client_id: import.meta.env.VITE_CLIENT_ID,
  redirect_uri: import.meta.env.VITE_REDIRECT_URI,
  silent_redirect_uri: import.meta.env.VITE_REDIRECT_URI,
  scope: "openid profile email offline_access", // offline_access scope allow your client to retrieve the refresh_token
  authority: import.meta.env.VITE_AUTHORITY,
  resource: [import.meta.env.VITE_WIP_API_URL],
  userStore:
    typeof window !== "undefined"
      ? new WebStorageStateStore({ store: window.localStorage })
      : undefined,
};

export default configuration;
