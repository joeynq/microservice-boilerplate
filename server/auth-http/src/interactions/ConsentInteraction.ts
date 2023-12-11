import { Inject, Post } from "@tsed/common";
import { Interaction, OidcCtx, OidcProvider } from "@tsed/oidc-provider";
import { Name } from "@tsed/schema";
import { Vite } from "@tsed/vite-ssr-plugin";
import { InteractionResults } from "oidc-provider";

@Interaction({
  name: "consent",
  requestable: true,
})
@Name("Oidc")
export class ConsentInteraction {
  @Inject()
  oidc: OidcProvider;

  @Vite()
  async $prompt(@OidcCtx() oidcCtx: OidcCtx) {
    const account = await oidcCtx.findAccount();
    return oidcCtx.interactionPrompt({
      title: "Authorize",
      account,
      flash: false,
    });
  }

  @Post("/confirm")
  async confirm(@OidcCtx() oidcCtx: OidcCtx) {
    oidcCtx.checkInteractionName("content");

    const grant = await oidcCtx.getGrant();
    const details = oidcCtx.prompt.details as {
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
      grant.addOIDCClaims(missingOIDClaims);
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
    const consent: InteractionResults["consent"] = {};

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
