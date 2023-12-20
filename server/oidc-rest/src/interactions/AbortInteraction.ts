import { ViteRemix } from "@module/vite-remix";
import { Inject } from "@tsed/common";
import {
  Interaction,
  InteractionMethods,
  OidcCtx,
  OidcProvider,
} from "@tsed/oidc-provider";
import { Name } from "@tsed/schema";

@Interaction({
  name: "abort",
})
@Name("Oidc")
export class AbortInteraction implements InteractionMethods {
  @Inject()
  oidc: OidcProvider;

  @ViteRemix()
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
