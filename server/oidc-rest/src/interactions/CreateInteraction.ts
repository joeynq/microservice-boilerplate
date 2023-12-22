import { ViteRemix } from "@module/vite-remix";
import { BodyParams, Inject, Post } from "@tsed/common";
import { Env } from "@tsed/core";
import { Constant } from "@tsed/di";
import { Interaction, InteractionMethods, OidcCtx } from "@tsed/oidc-provider";
import { Name } from "@tsed/schema";
import { RegisterPayload } from "src/dto/RegisterPayload";
import { AccountService } from "../services";

@Interaction({
  name: "create",
  requestable: true,
})
@Name("Oidc")
export class LoginInteraction implements InteractionMethods {
  @Constant("env")
  env: Env;

  @Inject()
  accounts: AccountService;

  @ViteRemix()
  async $prompt(@OidcCtx() oidcCtx: OidcCtx) {
    await oidcCtx.checkClientId();

    return oidcCtx.interactionPrompt({
      title: "Sign-in",
      flash: false,
    });
  }

  @Post("/create")
  async submit(
    @BodyParams() payload: RegisterPayload,
    @OidcCtx() oidcCtx: OidcCtx,
  ) {
    oidcCtx.checkInteractionName("create");

    const account = await this.accounts.create(payload.email, payload.password);

    if (!account) {
      return oidcCtx.interactionPrompt({
        params: {
          login_hint: payload.email,
        },
        title: "Register",
        flash: "Invalid email or password.",
      });
    }

    return oidcCtx.interactionFinished({
      create: {
        accountId: account.accountId,
        flash:
          "Your account has been created! Please check your email to verify your account.",
      },
    });
  }
}
