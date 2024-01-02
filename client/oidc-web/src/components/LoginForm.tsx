import {
  Anchor,
  Button,
  Card,
  Checkbox,
  Group,
  PasswordInput,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useCallback } from "react";
import { get, useForm } from "react-hook-form";
import { ajvResolver } from "~/lib/ajv";
import { LoginPayload, loginSchema } from "~/schema/login";

export interface LoginFormProps {
  onSwitchMode: () => void;
}

export const LoginForm = ({ onSwitchMode }: LoginFormProps) => {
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
    <>
      <Card
        withBorder
        component="form"
        action=""
        method="post"
        className="my-8"
        onSubmit={handleSubmit((values) => login(values))}
      >
        <Title className="text-center mt-4" order={2}>
          Login to your account
        </Title>
        <Card.Section className="p-8">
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
        </Card.Section>
      </Card>
      <Text c="dimmed" size="sm" ta="center">
        Don&lsquo;t have account yet?{" "}
        <Anchor size="sm" component="button" onClick={onSwitchMode}>
          Sign up
        </Anchor>
      </Text>
    </>
  );
};
