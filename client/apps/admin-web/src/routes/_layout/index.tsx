import { Button } from "@mantine/core";
import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "react-oidc-context";

export const Route = createFileRoute("/_layout/")({
  component: HomePage,
});

function HomePage() {
  const auth = useAuth();
  return (
    <div className="mt-3 container-fluid">
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Welcome !!!</h5>
          <Button onClick={auth.removeUser}>Sign out</Button>
        </div>
      </div>
    </div>
  );
}
