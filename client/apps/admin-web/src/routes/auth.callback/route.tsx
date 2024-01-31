import { useNavigate } from "@remix-run/react";
import { AuthCallback } from "@ui/auth";

export default function Authenticated() {
  const navigate = useNavigate();
  return <AuthCallback redirect={navigate} defaultRedirectUrl="/" />;
}
