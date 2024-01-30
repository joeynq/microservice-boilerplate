import { Center, Container, Title } from "@mantine/core";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import Logo from "../assets/Logo.svg?react";
import { LoginForm, RegisterForm } from "../components";

export const Route = createFileRoute("/interaction/$uid")({
  component: Interaction,
  loader: ({ context }) => context,
});

export interface InteractionPageProps {
  uid: string;
  prompt?: "login" | "register" | "consent";
  // profileSchema: any;
}

function Interaction() {
  const pageProps = Route.useLoaderData<InteractionPageProps>();

  const {
    // profileSchema: schema,
    uid,
    prompt: defaultPrompt = "login",
  } = pageProps;
  const [prompt, setPrompt] = useState<"login" | "register" | "consent">(
    defaultPrompt,
  );

  return (
    <Center className="w-full h-screen bg-slate-50">
      <Container className="w-[480px]">
        <Title ta="center">
          <Logo className="w-40" />
        </Title>
        {/* {prompt === "consent" && <ConsentForm {...props} />} */}
        {prompt === "login" && (
          <LoginForm uid={uid} onSwitchMode={() => setPrompt("register")} />
        )}
        {prompt === "register" && (
          <RegisterForm
            uid={uid}
            schema={{}}
            onSwitchMode={() => setPrompt("login")}
          />
        )}
      </Container>
    </Center>
  );
}
