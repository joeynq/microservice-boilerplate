import { createFileRoute } from "@tanstack/react-router";
import { AuthCallback } from "@ui/auth";

export const Route = createFileRoute("/auth/callback")({
  component: Authenticated,
});

function Authenticated() {
  return (
    <AuthCallback
      redirect={(url) => {
        window.history.replaceState({}, "", url);
      }}
      defaultRedirectUrl="/"
    />
  );
}
