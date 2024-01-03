import { Button } from "@mantine/core";
import { useAuth } from "react-oidc-context";

export default function HomePage() {
  const auth = useAuth();
  return (
    <div className="container-fluid mt-3">
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Welcome !!!</h5>
          <Button onClick={auth.removeUser}>Sign out</Button>
        </div>
      </div>
    </div>
  );
}
