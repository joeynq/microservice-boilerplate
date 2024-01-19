import {
  Button,
  Card,
  Center,
  Container,
  Group,
  Image,
  List,
  Text,
  Title,
} from "@mantine/core";
import { useDocumentTitle } from "@mantine/hooks";
import { LoaderFunction, json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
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
  exitUrl?: string;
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

  useDocumentTitle("Consent");

  return (
    <Center className="w-full h-screen bg-slate-50">
      <Container className="w-[480px]">
        <Title ta="center">
          <Image
            className="inline-block w-40"
            src="https://upload.wikimedia.org/wikipedia/commons/c/c8/OpenID_logo.svg"
          />
        </Title>
        <Card withBorder className="my-8">
          <Title className="mt-4 text-center" order={2}>
            Permission Request
          </Title>
          <Card.Section className="p-8 space-y-4">
            <Text c="dimmed" size="sm" ta="center">
              <strong>{pageProps.client.clientName}</strong> is requesting
              access to your account.
            </Text>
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

            <form action="confirm" method="POST">
              <Group grow>
                <a href={pageProps.exitUrl}>
                  <Button variant="light" fullWidth>
                    Deny
                  </Button>
                </a>
                <Button type="submit" variant="gradient">
                  Allow
                </Button>
              </Group>
            </form>
          </Card.Section>
        </Card>
      </Container>
    </Center>
  );
}
