import { ViteRemix } from "@module/vite-remix";
import { Inject, Post } from "@tsed/common";
import {
  Interaction,
  InteractionMethods,
  OidcCtx,
  OidcProvider,
  Params,
  Prompt,
} from "@tsed/oidc-provider";
import { Name } from "@tsed/schema";

@Interaction({
  name: "consent",
  requestable: true,
})
@Name("Oidc")
export class ConsentInteraction implements InteractionMethods {
  @Inject()
  oidc: OidcProvider;

  @ViteRemix()
  async $prompt(
    @OidcCtx() oidcCtx: OidcCtx,
    @Params("client_id") clientId: string,
  ) {
    const account = await oidcCtx.findAccount();
    const client = await oidcCtx.findClient(clientId);

    return oidcCtx.interactionPrompt({
      title: "Authorize",
      account,
      flash: false,
      exitUrl: client?.postLogoutRedirectUris?.[0],
      prompt: "consent",
    });
  }

  @Post("/confirm")
  async confirm(@OidcCtx() oidcCtx: OidcCtx, @Prompt() prompt: Prompt) {
    oidcCtx.checkInteractionName("consent");

    const grant = await oidcCtx.getGrant();
    const details = prompt.details as {
      missingOIDCScope: string[];
      missingResourceScopes: Record<string, string[]>;
      missingOIDClaims: string[];
    };

    const { missingOIDCScope, missingOIDClaims, missingResourceScopes } =
      details;

    if (missingOIDCScope) {
      grant.addOIDCScope(missingOIDCScope.join(" "));
      // use grant.rejectOIDCScope to reject a subset or the whole thing
    }
    if (missingOIDClaims) {
      grant.addOIDCClaims(missingOIDCScope);
      // use grant.rejectOIDCClaims to reject a subset or the whole thing
    }

    if (missingResourceScopes) {
      // eslint-disable-next-line no-restricted-syntax
      for (const [indicator, scopes] of Object.entries(missingResourceScopes)) {
        grant.addResourceScope(indicator, scopes.join(" "));
        // use grant.rejectResourceScope to reject a subset or the whole thing
      }
    }

    const grantId = await grant.save();

    const consent: Record<string, unknown> = {};

    if (!oidcCtx.grantId) {
      // we don't have to pass grantId to consent, we're just modifying existing one
      consent.grantId = grantId;
    }

    return oidcCtx.interactionFinished(
      { consent },
      { mergeWithLastSubmission: true },
    );
  }
}
