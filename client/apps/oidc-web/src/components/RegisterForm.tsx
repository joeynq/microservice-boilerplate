import { Anchor, Button, Card, Text, Title } from "@mantine/core";
import { useDocumentTitle } from "@mantine/hooks";
import { RegisterPayload, RegisterPayloadSchema } from "@sdk/oidc";
import { AutoForm, ajvResolver } from "@ui/auto-form";
import { useForm } from "react-hook-form";

export interface RegisterFormProps {
  onSwitchMode: () => void;
  schema: unknown;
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

  useDocumentTitle("Register");

  return (
    <>
      <Card
        withBorder
        component="form"
        action={`/interaction/${uid}/register`}
        method="post"
        className="my-8"
        // onSubmit={handleSubmit((values) => login(values))}
      >
        <Title className="mt-4 text-center" order={2}>
          Create your account
        </Title>

        <Card.Section className="p-8">
          <AutoForm
            schema={{
              ...RegisterPayloadSchema,
              properties: {
                ...RegisterPayloadSchema.properties,
                profile: schema as never,
              },
            }}
            form={form}
          />
          <Button fullWidth mt="xl" type="submit">
            Create account
          </Button>
        </Card.Section>
      </Card>
      <Text c="dimmed" size="sm" ta="center" mt={5}>
        Already have an account?{" "}
        <Anchor
          size="sm"
          component="button"
          className="text-red-600"
          onClick={onSwitchMode}
        >
          Sign in
        </Anchor>
      </Text>
    </>
  );
};
