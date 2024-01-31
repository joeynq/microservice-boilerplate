import {
  Anchor,
  Button,
  Card,
  Group,
  PasswordInput,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useDocumentTitle } from "@mantine/hooks";
import { LoginPayload, LoginPayloadSchema } from "@sdk/oidc";
import { ajvResolver, useFormError } from "@ui/form-utils";
import { FormEventHandler, useCallback, useRef } from "react";
import { useForm } from "react-hook-form";

export interface LoginFormProps {
  onSwitchMode: () => void;
  uid: string;
}

export const LoginForm = ({ onSwitchMode, uid }: LoginFormProps) => {
  const { trigger, register, formState } = useForm<LoginPayload>({
    resolver: ajvResolver(LoginPayloadSchema),
  });

  const getError = useFormError<LoginPayload>(formState);

  useDocumentTitle("Login");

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
        action={`/interaction/${uid}/login`}
        method="post"
        className="my-8"
        onSubmit={login}
        ref={formRef}
        data-bitwarden-watching="1"
      >
        <Title className="mt-4 text-center" order={2}>
          Login to your account
        </Title>
        <Card.Section className="p-8">
          <TextInput
            label="Email"
            placeholder="you@mantine.dev"
            required
            error={getError("email")}
            {...register("email")}
          />
          <PasswordInput
            label="Password"
            placeholder="Your password"
            required
            mt="md"
            {...register("password")}
            error={getError("password")}
          />
          <Group justify="space-between" mt="lg">
            <Anchor component="button" size="sm">
              Forgot password?
            </Anchor>
          </Group>
          <Button fullWidth mt="xl" type="submit" variant="gradient">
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
