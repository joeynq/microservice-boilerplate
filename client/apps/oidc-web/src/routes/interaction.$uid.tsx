import { Center, Container, Title } from "@mantine/core";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import Logo from "../assets/Logo.svg?react";
import {
  ConsentForm,
  InteractionPageProps,
  LoginForm,
  RegisterForm,
} from "../components";

export const Route = createFileRoute("/interaction/$uid")({
  component: Interaction,
  loader: ({ context }) => context,
});

function Interaction() {
  const pageProps = Route.useLoaderData<InteractionPageProps>();

  const {
    // profileSchema: schema,
    view,
    uid,
    prompt: defaultPrompt = "login",
    profileSchema,
  } = pageProps;
  const [prompt, setPrompt] = useState<"login" | "create" | "consent">(
    view || defaultPrompt,
  );

  return (
    <Center className="w-full h-screen bg-slate-50">
      <Container className="w-[480px]">
        <Title ta="center">
          <Logo className="w-40" />
        </Title>
        {prompt === "consent" && <ConsentForm {...pageProps} />}
        {prompt === "login" && (
          <LoginForm uid={uid} onSwitchMode={() => setPrompt("create")} />
        )}
        {prompt === "create" && (
          <RegisterForm
            uid={uid}
            schema={profileSchema}
            onSwitchMode={() => setPrompt("login")}
          />
        )}
      </Container>
    </Center>
  );
}
