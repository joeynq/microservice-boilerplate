import { AuthProviderProps } from "react-oidc-context";

const configuration: AuthProviderProps = {
  client_id: "admin",
  redirect_uri: "http://localhost:5173",
  silent_redirect_uri: "http://localhost:5173",
  scope: "openid profile email offline_access", // offline_access scope allow your client to retrieve the refresh_token
  authority: "http://localhost:8080",
};

export default configuration;
