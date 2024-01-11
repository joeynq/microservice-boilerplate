import { Center, Container, Text, Title } from "@mantine/core";
import { LoaderFunction, json } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";

export const loader: LoaderFunction = async ({ context }) => {
  return json(context);
};

export default function AuthError() {
  const { pageProps } = useLoaderData<typeof loader>();
  return (
    <Center className="h-screen">
      <Container className="py-10">
        <div className="text-center font-bold text-6xl mb-4 text-slate-300">
          {pageProps.error.statusCode}
        </div>
        <Title className="text-center font-bold text-3xl">
          Bad authorization request
        </Title>
        <Text c="dimmed" size="lg" ta="center" className="my-4 mx-auto">
          {pageProps.error.error_description}
        </Text>
      </Container>
    </Center>
  );
}
