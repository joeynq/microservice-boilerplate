import { nanoid } from "nanoid";
import { PropsWithChildren, useState } from "react";
import { hasAuthParams, useAuth } from "react-oidc-context";
import { useLoginRedirect } from "./store";
import { useIsomorphicEffect } from "./useIsomorphicEffect";

export interface ProtectedRouteProps {
  authenticating?: React.ReactNode;
  fallback?: React.ReactNode;
  successRedirect?: string;
}

export const ProtectedRoute = ({
  children,
  authenticating = <div>Signing you in/out...</div>,
  fallback = <div>Unable to log in</div>,
  successRedirect = window.location.pathname,
}: PropsWithChildren<ProtectedRouteProps>) => {
  const auth = useAuth();
  const [hasTriedSignin, setHasTriedSignin] = useState(false);
  const { setLoginRedirect } = useLoginRedirect();

  // automatically sign-in
  useIsomorphicEffect(() => {
    if (
      !hasAuthParams() &&
      !auth.isAuthenticated &&
      !auth.activeNavigator &&
      !auth.isLoading &&
      !hasTriedSignin
    ) {
      setLoginRedirect(successRedirect);
      setHasTriedSignin(true);
      auth.signinRedirect({ nonce: nanoid() });
    }
    return auth.events.addAccessTokenExpiring(() => {
      auth.signinSilent({
        resource: auth.settings.resource,
        scope: auth.settings.scope,
      });
    });
  }, [auth, hasTriedSignin]);

  if (auth.isLoading) {
    return authenticating;
  }

  if (!auth.isAuthenticated) {
    return fallback;
  }
  return <>{children}</>;
};
