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
import { LoginPayload, LoginPayloadSchema } from "@sdk/oidc";
import { ajvResolver } from "@ui/auto-form";
import { FormEventHandler, useCallback, useRef } from "react";
import { get, useForm } from "react-hook-form";

export interface LoginFormProps {
  onSwitchMode: () => void;
}

export const LoginForm = ({ onSwitchMode }: LoginFormProps) => {
  const {
    trigger,
    register,
    formState: { errors },
  } = useForm<LoginPayload>({
    resolver: ajvResolver(LoginPayloadSchema),
  });

  const formRef = useRef<HTMLFormElement>(null);

  const login: FormEventHandler<HTMLFormElement> = useCallback(
    async (e) => {
      e.preventDefault();
      const isValid = await trigger();
      if (isValid) {
        formRef.current?.submit();
      }
    },
    [trigger],
  );

  return (
    <>
      <Card
        withBorder
        component="form"
        action=""
        method="post"
        className="my-8"
        onSubmit={login}
        ref={formRef}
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
