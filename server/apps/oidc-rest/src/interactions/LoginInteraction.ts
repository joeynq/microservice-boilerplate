import { ISettingService } from "@domain/oidc/interfaces";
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
import { Name, Returns } from "@tsed/schema";
import { AccountDTO, OidcWebhookEvent } from "../dto/models";
import { LoginPayload, RegisterPayload } from "../dto/payloads";
import { AccountWebhookService, OidcAccountService } from "../services";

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
  @Inject() webhook: AccountWebhookService;

  @InjectService(ISettingService)
  settings: ISettingService;

  @Vite()
  async $prompt(@OidcCtx() oidcCtx: OidcCtx) {
    await oidcCtx.checkClientId();

    const profileSchema = await this.settings.getByName("profile");

    return oidcCtx.interactionPrompt({
      title: "Register",
      flash: false,
      view: oidcCtx.params["view"],
      profileSchema: profileSchema?.schema,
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

  @Post("/register")
  @Returns(201, AccountDTO)
  async register(
    @BodyParams() payload: RegisterPayload,
    @OidcCtx() oidcCtx: OidcCtx,
  ) {
    oidcCtx.checkInteractionName("login");
    oidcCtx.checkClientId();

    const clientId = <string>oidcCtx.params["client_id"];
    const client = await oidcCtx.findClient(clientId);

    const account = await this.accounts.create(
      payload.email,
      payload.password,
      payload.profile,
    );
    const query = this.accounts.buildAuthUrl({
      clientId,
      hint: payload.email,
      prompt: "login",
      view: "email_verification",
      scope: oidcCtx.params["scope"],
      redirectUri: oidcCtx.params["redirect_uri"],
    });

    if (client?.account_webhook) {
      await this.webhook.notify(new OidcWebhookEvent());
    }

    console.log("query", query);
    return account;
  }
}
