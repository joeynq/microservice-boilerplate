import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AuthCallback } from "@ui/auth";

export const Route = createFileRoute("/auth/callback")({
  component: Authenticated,
});

function Authenticated() {
  const navigate = useNavigate();
  return (
    <AuthCallback
      redirect={(url) => {
        navigate({
          from: "/auth/callback",
          to: url,
          replace: true,
        });
      }}
      defaultRedirectUrl="/"
    />
  );
}
