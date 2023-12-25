import { OidcException } from "@domain/oidc";
import { ViteRemix } from "@module/vite-remix";
import { $log, BodyParams, Inject, Post } from "@tsed/common";
import { Env } from "@tsed/core";
import { Constant } from "@tsed/di";
import { Interaction, InteractionMethods, OidcCtx } from "@tsed/oidc-provider";
import { Name } from "@tsed/schema";
import { RegisterPayload } from "../dto/RegisterPayload";
import { OidcAccountService } from "../services";

@Interaction({
  name: "create",
  requestable: true,
})
@Name("Oidc")
export class CreateInteraction implements InteractionMethods {
  @Constant("env")
  env: Env;

  @Inject()
  accounts: OidcAccountService;

  @ViteRemix()
  async $prompt(@OidcCtx() oidcCtx: OidcCtx) {
    await oidcCtx.checkClientId();

    return oidcCtx.interactionPrompt({
      title: "Register",
      flash: false,
    });
  }

  @Post("/create")
  async submit(
    @BodyParams() payload: RegisterPayload,
    @OidcCtx() oidcCtx: OidcCtx,
  ) {
    oidcCtx.checkInteractionName("create");

    try {
      const account = await this.accounts.create(
        payload.email,
        payload.password,
        oidcCtx.params.clientId,
      );
      return oidcCtx.interactionFinished({
        create: {
          accountId: account.accountId,
          flash:
            "Your account has been created! Please check your email to verify your account.",
        },
      });
    } catch (error) {
      error instanceof OidcException ? $log.warn(error) : $log.error(error);
      return oidcCtx.interactionPrompt({
        params: {
          login_hint: payload.email,
        },
        title: "Register",
        flash: "Invalid email or password.",
        message: (error as Error).message,
      });
    }
  }
}
