import { Inject } from "@tsed/common";
import {
  Interaction,
  OidcCtx,
  OidcProvider,
  InteractionMethods,
} from "@tsed/oidc-provider";
import { Name } from "@tsed/schema";
import { Vite } from "@tsed/vite-ssr-plugin";

@Interaction({
  name: "abort",
})
@Name("Oidc")
export class AbortInteraction implements InteractionMethods {
  @Inject()
  oidc: OidcProvider;

  @Vite()
  $prompt(@OidcCtx() oidcCtx: OidcCtx): Promise<any> {
    return oidcCtx.interactionFinished(
      {
        error: "access_denied",
        error_description: "End-User aborted interaction",
      },
      {
        mergeWithLastSubmission: false,
      },
    );
  }
}
