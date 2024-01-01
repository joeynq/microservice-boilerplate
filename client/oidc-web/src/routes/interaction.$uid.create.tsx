/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Anchor,
  Button,
  Checkbox,
  Container,
  Group,
  Paper,
  Text,
  Title,
} from "@mantine/core";
import { LoaderFunction, json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { AutoForm, createValidator } from "@ui/uniforms-mantine";
import { JSONSchemaType } from "ajv";
import { useEffect, useState } from "react";
import { JSONSchemaBridge } from "uniforms-bridge-json-schema";
import { ajv } from "~/lib/ajv";

export const loader: LoaderFunction = async ({ context }) => {
  const { profileSchema } = context.pageProps as any;
  const { registerSchema } = await import("~/schema/register.ts");

  if (profileSchema) {
    registerSchema.properties.profile = profileSchema as JSONSchemaType<
      Record<string, unknown>
    >;
  }

  return json({
    schema: registerSchema,
  });
};

export default function InteractionPage() {
  const { schema } = useLoaderData<typeof loader>();

  const [bridge, setBridge] = useState<JSONSchemaBridge | null>(null);
  useEffect(() => {
    if (!bridge) {
      const validator = ajv.compile(schema);
      setBridge(
        new JSONSchemaBridge({ schema, validator: createValidator(validator) }),
      );
    }
  }, [bridge, schema]);

  // const login = useCallback(async (values) => {
  //   const response = await fetch(window.location.href + "/login", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify(values),
  //   });

  //   if (response.ok) {
  //     const json = await response.json();
  //     console.log(json);
  //     return;
  //   }

  //   throw new Error("Invalid credentials");
  // }, []);

  return (
    <Container size={420} my={40}>
      <Title ta="center">Create your account</Title>
      <Text c="dimmed" size="sm" ta="center" mt={5}>
        Do not have an account yet?{" "}
        <Anchor size="sm" component="button" className="text-red-600">
          Create account
        </Anchor>
      </Text>

      <Paper withBorder shadow="md" p={30} mt={30} radius="md">
        {bridge && (
          <AutoForm
            id="login-form"
            schema={bridge}
            onSubmit={(values) => {
              console.log(values);
            }}
          />
        )}

        <Group justify="space-between" mt="lg">
          <Checkbox label="Remember me" />
          <Anchor component="button" size="sm">
            Forgot password?
          </Anchor>
        </Group>
        <Button fullWidth mt="xl" type="submit" form="login-form">
          Sign in
        </Button>
      </Paper>
    </Container>
  );
}
