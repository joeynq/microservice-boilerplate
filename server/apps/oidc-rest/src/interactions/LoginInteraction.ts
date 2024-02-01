import { ICustomerService } from "@domain/oidc/interfaces";
import { InjectService } from "@module/infra";
import { Vite } from "@module/vite";
import { BodyParams, Inject, Post } from "@tsed/common";
import { Env } from "@tsed/core";
import { Constant } from "@tsed/di";
import {
  Interaction,
  InteractionMethods,
  OidcCtx,
  OidcProvider,
} from "@tsed/oidc-provider";
import { Name } from "@tsed/schema";
import { LoginPayload } from "../dto/payloads";
import { OidcAccountService } from "../services";

@Interaction({
  name: "login",
  requestable: true,
})
@Name("Oidc")
export class LoginInteraction implements InteractionMethods {
  @Constant("env")
  env: Env;

  @Inject() accounts: OidcAccountService;
  @Inject() oidc: OidcProvider;
  @InjectService("ICustomerService") customerService: ICustomerService;

  @Vite()
  async $prompt(@OidcCtx() oidcCtx: OidcCtx) {
    await oidcCtx.checkClientId();

    return oidcCtx.interactionPrompt({
      title: "Sign-in",
      flash: false,
      prompt: "login",
    });
  }

  @Post("/login")
  @Vite()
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

    return oidcCtx.interactionFinished(
      {
        login: {
          accountId: account.accountId,
        },
      },
      {
        mergeWithLastSubmission: true,
      },
    );
  }
}
