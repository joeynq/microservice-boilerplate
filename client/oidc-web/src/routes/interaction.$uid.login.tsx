/* eslint-disable @typescript-eslint/no-explicit-any */
import { Center, Container, Image, Title } from "@mantine/core";
import { LoaderFunctionArgs, json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { useState } from "react";
import { LoginForm } from "~/components/LoginForm";
import { RegisterForm } from "~/components/RegisterForm";
import { registerSchema } from "~/schema/register";

export const loader = async ({ context }: LoaderFunctionArgs) => {
  const { profileSchema } = context.pageProps as any;

  return json({
    schema: profileSchema,
  });
};

export default function InteractionPage() {
  const { schema } = useLoaderData<typeof loader>();
  registerSchema.properties.profile = schema;
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <Center className="w-full h-screen bg-slate-50">
      <Container className="w-[480px]">
        <Title ta="center">
          <Image
            className="w-40 inline-block"
            src="https://upload.wikimedia.org/wikipedia/commons/c/c8/OpenID_logo.svg"
          />
        </Title>
        {mode === "login" ? (
          <LoginForm onSwitchMode={() => setMode("register")} />
        ) : (
          <RegisterForm
            schema={registerSchema}
            onSwitchMode={() => setMode("login")}
          />
        )}
      </Container>
    </Center>
  );
}
