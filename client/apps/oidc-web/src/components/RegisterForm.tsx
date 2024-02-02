import {
  Anchor,
  Button,
  Card,
  PasswordInput,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useDocumentTitle } from "@mantine/hooks";
import { InteractionService, RegisterPayload, RegisterPayloadSchema } from "@sdk/oidc";
import { AutoForm } from "@ui/auto-form";
import { ajvResolver, useFormError } from "@ui/form-utils";
import { FormEventHandler, useCallback, useRef } from "react";
import { useForm } from "react-hook-form";
import { interactionApi } from "../api/interactionApi";

export interface RegisterFormProps {
  onSwitchMode: () => void;
  schema: any;
  uid: string;
}

export const RegisterForm = ({
  onSwitchMode,
  schema,
  uid,
}: RegisterFormProps) => {
  const form = useForm<RegisterPayload>({
    resolver: ajvResolver(RegisterPayloadSchema),
  });
  const { register, trigger, getValues } = form;
  const getError = useFormError(form.formState);

  useDocumentTitle("Register");

  const formRef = useRef<HTMLFormElement>(null);

  const createAccount: FormEventHandler<HTMLFormElement> = useCallback(
    async (e) => {
      e.preventDefault();
      const isValid = await trigger();

      console.log(isValid, form.getValues())
      if (isValid) {
        interactionApi.register(uid, getValues())
      }
    },
    [trigger],
  );

  // console.log("form", form)

  return (
    <>
      <Card
        withBorder
        component="form"
        action={`/interaction/${uid}/register`}
        method="post"
        className="my-8"
        ref={formRef}
        onSubmit={createAccount}
      >
        <Title className="mt-4 text-center" order={2}>
          Create your account
        </Title>

        <Card.Section className="p-8 space-y-4">
          <TextInput
            label="Email"
            description="Use as your account identifier"
            error={getError("email")}
            {...register("email")}
          />
          <PasswordInput
            label="Password"
            description="Use to login to your account"
            error={getError("password")}
            {...register("password")}
          />
          <AutoForm schema={schema} form={form} name="profile" />
          <Button fullWidth mt="xl" type="submit">
            Create account
          </Button>
        </Card.Section>
      </Card>
      <Text c="dimmed" size="sm" ta="center" mt={5}>
        Already have an account?{" "}
        <Anchor size="sm" component="button" onClick={onSwitchMode}>
          Sign in
        </Anchor>
      </Text>
    </>
  );
};
