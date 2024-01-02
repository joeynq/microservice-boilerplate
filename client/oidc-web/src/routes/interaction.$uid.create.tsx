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
import { LoaderFunctionArgs, json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { AutoForm } from "@ui/mantine";
import { useForm } from "react-hook-form";
import { ajvResolver } from "~/lib/ajv";
import { RegisterPayload, registerSchema } from "~/schema/register";

export const loader = async ({ context }: LoaderFunctionArgs) => {
  const { profileSchema } = context.pageProps as any;

  return json({
    schema: profileSchema,
  });
};

export default function InteractionPage() {
  const { schema } = useLoaderData<typeof loader>();

  registerSchema.properties.profile = schema;

  const form = useForm<RegisterPayload>({
    resolver: ajvResolver(registerSchema),
  });

  return (
    <Container size={420} my={40}>
      <Title ta="center">Create your account</Title>
      <Text c="dimmed" size="sm" ta="center" mt={5}>
        Already have an account?{" "}
        <Anchor size="sm" component="button" className="text-red-600">
          Sign in
        </Anchor>
      </Text>

      <Paper withBorder shadow="md" p={30} mt={30} radius="md">
        <form onSubmit={form.handleSubmit(console.log)}>
          <AutoForm schema={registerSchema} form={form} />

          <Group justify="space-between" mt="lg">
            <Checkbox label="Remember me" />
          </Group>
          <Button fullWidth mt="xl" type="submit">
            Sign in
          </Button>
        </form>
      </Paper>
    </Container>
  );
}
