import { User } from "oidc-client-ts";

export function getUser() {
  const oidcStorage = localStorage.getItem(
    `oidc.user:<your authority>:<your client id>`,
  );
  if (!oidcStorage) {
    return null;
  }

  return User.fromStorageString(oidcStorage);
}
