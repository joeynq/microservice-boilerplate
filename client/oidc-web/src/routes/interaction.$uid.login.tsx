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
import { useForm } from "@mantine/form";
import { LoaderFunction, json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { valibotResolver } from "mantine-form-valibot-resolver";
import { useCallback } from "react";
import { Input, email, minLength, object, regex, string } from "valibot";

export const loader: LoaderFunction = async ({ context }) => {
  return json({ pageContext: context });
};

export default function InteractionPage() {
  const pageContext = useLoaderData<typeof loader>();
  console.log(pageContext);

  const schema = object({
    email: string([email("Please enter a valid email address")]),
    password: string(
    //   [
    //   minLength(8, "Password must be at least 8 characters long"),
    //   regex(
    //     /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])/,
    //     "Password must contain at least one uppercase letter, one lowercase letter, one number and one special character",
    //   ),
    // ]
    ),
  });

  const login = useCallback(async (values: Input<typeof schema>) => {
    const response = await fetch(window.location.href + "/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (response.ok) {
      const json = await response.json();
      console.log(json);
      return;
    }

    throw new Error("Invalid credentials");
  }, []);

  const form = useForm({
    validate: valibotResolver(schema),
  });
  return (
    <form
      action=""
      method="post"
      onSubmit={form.onSubmit((values) => login(values))}
    >
      <Container size={420} my={40}>
        <Title ta="center">Welcome back!</Title>
        <Text c="dimmed" size="sm" ta="center" mt={5}>
          Do not have an account yet?{" "}
          <Anchor size="sm" component="button" className="text-red-600">
            Create account
          </Anchor>
        </Text>

        <Paper withBorder shadow="md" p={30} mt={30} radius="md">
          <TextInput
            label="Email"
            placeholder="you@mantine.dev"
            required
            {...form.getInputProps("email")}
          />
          <PasswordInput
            label="Password"
            placeholder="Your password"
            required
            mt="md"
            {...form.getInputProps("password")}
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
