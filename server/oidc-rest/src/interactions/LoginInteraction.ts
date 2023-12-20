import { ViteRemix } from "@module/vite-remix";
import { BodyParams, Inject, Post } from "@tsed/common";
import { Env } from "@tsed/core";
import { Constant } from "@tsed/di";
import { Interaction, InteractionMethods, OidcCtx } from "@tsed/oidc-provider";
import { Name } from "@tsed/schema";
import { AccountService } from "../services";
import { LoginPayload } from "../dto/LoginPayload";

@Interaction({
  name: "login",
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

  @Post("/login")
  @ViteRemix()
  async submit(
    @BodyParams() payload: LoginPayload,
    @OidcCtx() oidcCtx: OidcCtx,
  ) {
    oidcCtx.checkInteractionName("login");

    const account = await this.accounts.authenticate(
      payload.email,
      payload.password,
    );

    if (!account) {
      return oidcCtx.interactionPrompt({
        params: {
          login_hint: payload.email,
        },
        title: "Sign-in",
        flash: "Invalid email or password.",
      });
    }

    return oidcCtx.interactionFinished({
      login: {
        accountId: account.accountId,
      },
    });
  }
}
