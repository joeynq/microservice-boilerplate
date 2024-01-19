/* eslint-disable @typescript-eslint/no-explicit-any */
import { Center, Container, Title } from "@mantine/core";
import { LoaderFunctionArgs, json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { useState } from "react";
import Logo from "~/assets/Logo.svg?react";
import ConsentForm from "~/components/ConsentForm";
import { LoginForm } from "~/components/LoginForm";
import { RegisterForm } from "~/components/RegisterForm";

export const loader = async ({ context }: LoaderFunctionArgs) => {
  return json(context.pageProps as any);
};

export default function InteractionPage() {
  const pageProps = useLoaderData<typeof loader>();
  console.log(pageProps);
  const {
    profileSchema: schema,
    uid,
    prompt: defaultPrompt = "login",
  } = pageProps;
  const [prompt, setPrompt] = useState<"login" | "register" | "consent">(
    defaultPrompt,
  );

  if (!uid) {
    throw new Error("No UID provided");
  }

  return (
    <Center className="w-full h-screen bg-slate-50">
      <Container className="w-[480px]">
        <Title ta="center">
          <Logo className="w-40" />
        </Title>
        {prompt === "consent" && <ConsentForm {...pageProps} />}
        {prompt === "login" && (
          <LoginForm uid={uid} onSwitchMode={() => setPrompt("register")} />
        )}
        {prompt === "register" && (
          <RegisterForm
            uid={uid}
            schema={schema}
            onSwitchMode={() => setPrompt("login")}
          />
        )}
      </Container>
    </Center>
  );
}
