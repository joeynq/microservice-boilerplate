import { Anchor, Button, Card, Text, Title } from "@mantine/core";
import { AutoForm } from "@ui/mantine";
import { JSONSchemaType } from "ajv";
import { useForm } from "react-hook-form";
import { ajvResolver } from "~/lib/ajv";
import { RegisterPayload } from "~/schema/register";

export interface RegisterFormProps {
  schema: JSONSchemaType<RegisterPayload>;
  onSwitchMode: () => void;
}

export const RegisterForm = ({ schema, onSwitchMode }: RegisterFormProps) => {
  const form = useForm<RegisterPayload>({
    resolver: ajvResolver(schema),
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
        <Title className="text-center mt-4" order={2}>
          Create your account
        </Title>

        <Card.Section className="p-8">
          <AutoForm schema={schema} form={form} />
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
