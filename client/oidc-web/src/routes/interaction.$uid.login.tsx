import {
  Anchor,
  Button,
  Checkbox,
  Container,
  Group,
  Paper,
  PasswordInput,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { LoaderFunction, json } from "@remix-run/node";
import { useCallback } from "react";
import { get, useForm } from "react-hook-form";
import { ajvResolver } from "~/lib/ajv";
import { LoginPayload, loginSchema } from "~/schema/login";

export const loader: LoaderFunction = async ({ context }) => {
  return json({ pageProps: context.pageProps });
};

export default function InteractionPage() {
  const login = useCallback(async (values: LoginPayload) => {
    const response = await fetch(window.location.href, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (response.ok) {
      await response.json();
      return;
    }

    throw new Error("Invalid credentials");
  }, []);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<LoginPayload>({
    resolver: ajvResolver(loginSchema),
  });
  return (
    <form
      action=""
      method="post"
      onSubmit={handleSubmit((values) => login(values))}
    >
      <Container size={420} my={40}>
        <Title ta="center">Welcome back!</Title>
        <Text c="dimmed" size="sm" ta="center" mt={5}>
          Do not have an account yet?{" "}
          <Anchor size="sm" component="button" className="text-red-600">
            Create account
          </Anchor>
        </Text>

        <Paper shadow="md" p={30} mt={30} radius="md">
          <TextInput
            label="Email"
            placeholder="you@mantine.dev"
            required
            {...register("email")}
            error={get(errors, "email.message")}
          />
          <PasswordInput
            label="Password"
            placeholder="Your password"
            required
            mt="md"
            {...register("password")}
            error={get(errors, "password.message")}
          />
          <Group justify="space-between" mt="lg">
            <Checkbox label="Remember me" />
            <Anchor component="button" size="sm">
              Forgot password?
            </Anchor>
          </Group>
          <Button fullWidth mt="xl" type="submit">
            Sign in
          </Button>
        </Paper>
      </Container>
    </form>
  );
}
