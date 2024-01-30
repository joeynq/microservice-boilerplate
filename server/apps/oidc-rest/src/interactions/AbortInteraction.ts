import { Inject } from "@tsed/common";
import {
  Interaction,
  InteractionMethods,
  OidcCtx,
  OidcProvider,
} from "@tsed/oidc-provider";
import { Name } from "@tsed/schema";
import { Vite } from "@module/vite";

@Interaction({
  name: "abort",
})
@Name("Oidc")
export class AbortInteraction implements InteractionMethods {
  @Inject()
  oidc: OidcProvider;

  @Vite()
  $prompt(@OidcCtx() oidcCtx: OidcCtx) {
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
