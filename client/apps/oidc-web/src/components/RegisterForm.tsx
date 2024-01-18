import { Anchor, Button, Card, Text, Title } from "@mantine/core";
import { RegisterPayload, RegisterPayloadSchema } from "@sdk/oidc";
import { AutoForm, ajvResolver } from "@ui/auto-form";
import { useForm } from "react-hook-form";

export interface RegisterFormProps {
  onSwitchMode: () => void;
  schema: unknown;
}

export const RegisterForm = ({ onSwitchMode, schema }: RegisterFormProps) => {
  const form = useForm<RegisterPayload>({
    resolver: ajvResolver(RegisterPayloadSchema),
  });

  return (
    <>
      <Card
        withBorder
        component="form"
        action=""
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
              profile: schema,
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
