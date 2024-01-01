import {
  Button,
  Card,
  Center,
  Container,
  Group,
  List,
  Paper,
  Text,
  Title,
} from "@mantine/core";
import { LoaderFunction, json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { IconCheck } from "@tabler/icons-react";

type ConsentPrompt = {
  account: {
    accountId: string;
  };
  client: {
    clientId: string;
    clientName: string;
    logoUri?: string;
  };
  details: {
    missingOIDCScope?: string[];
    missingResourceScopes?: Record<string, string[]>;
    missingOIDClaims?: string[];
  };
  title?: string;
  dbg: {
    params: string;
    prompt: string;
  };
  uid: string;
};

const scopeDescriptions: Record<string, string> = {
  openid: "Access to your identity",
  profile: "Read your profile information",
  email: "Use your email address",
  phone: "Use your phone number",
  address: "Use access to your address",
  offline_access: "Allow offline access",
};

export const loader: LoaderFunction = async ({ context }) => {
  return json(context);
};

export default function ConsentPage() {
  const ctx = useLoaderData<typeof loader>();
  const pageProps = ctx.pageProps as ConsentPrompt;

  console.log(pageProps);

  return (
    <Container size={420} my={40}>
      <Title ta="center">
        {pageProps.title || "Consent"}
      </Title>

      <Text c="dimmed" size="sm" ta="center" mt={5}>
        <strong>{pageProps.client.clientName}</strong> is requesting access to
        your account.
      </Text>

      <Paper shadow="md" p={30} mt={30} radius="md">
        {pageProps.details.missingOIDCScope && (
          <>
            <Text size="sm">This will allow the application to:</Text>
            <List size="sm" mt={5}>
              {pageProps.details.missingOIDCScope?.map((scope) => (
                <List.Item
                  key={scope}
                  icon={<IconCheck className="w-4 h-4 text-green-600" />}
                >
                  {scopeDescriptions[scope] || scope}
                </List.Item>
              ))}
            </List>
          </>
        )}

        {pageProps.details.missingResourceScopes && (
          <>
            <Title order={4} size="sm">
              Resources
            </Title>
            <List size="sm">
              {Object.entries(
                pageProps.details.missingResourceScopes || {},
              ).map(([resource, scopes]) => (
                <List.Item key={resource}>
                  <strong>{resource}</strong>
                  <ul>
                    {scopes.map((scope) => (
                      <li key={scope}>{scope}</li>
                    ))}
                  </ul>
                </List.Item>
              ))}
            </List>
          </>
        )}

        <Group grow mt="xl">
          <a href={`/interaction/${pageProps.uid}/abort`}><Button variant="light">Deny</Button></a>
          <Button type="submit" variant="gradient">
            Allow
          </Button>
        </Group>
      </Paper>
    </Container>
  );
}
