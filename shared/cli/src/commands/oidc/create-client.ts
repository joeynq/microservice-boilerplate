import { ensure, ensurePromise } from "@shared/utils";
import { Command } from "commander";
import { resolve } from "path";

export interface CreateClientOptions {
  issuer: string;
  metadataFile: string;
  accessToken?: string;
}

export const createClient = async (options: CreateClientOptions) => {
  const discovery = await ensurePromise(
    fetch(`${options.issuer}/.well-known/openid-configuration`).then(
      (res) => res.json() as any,
    ),
  );

  ensure(discovery.registration_endpoint);

  const metadata = require(resolve(process.cwd(), options.metadataFile));

  const client = await ensurePromise(
    fetch(discovery.registration_endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${options.accessToken}`,
      },
      body: JSON.stringify(metadata),
    }).then((res) => res.json() as any),
  );

  console.log(client);

  console.group("Client created. Please save the following information:");
  console.log(`CLIENT_ID=${client.client_id}`);
  console.log(`CLIENT_SECRET=${client.client_secret || "(none)"}`);
  console.log(`AUTHORITY=${options.issuer}`);
  console.log(`REDIRECT_URI=${client.redirect_uris?.[0]}`);
};

export const command = new Command()
  .description("Create a new OIDC client")
  .requiredOption("--issuer <issuer>", "OIDC issuer URL")
  .requiredOption("--metadata-file <metadataFile>", "Path to the metadata file")
  .option(
    "--access-token <accessToken>",
    "Access token to use for registration",
  )
  .action(createClient);
