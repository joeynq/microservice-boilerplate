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
import { RegisterPayload } from "../dto/payloads";
import { OidcAccountService } from "../services";
import { NeedPrompt } from "../consts/interfaces";

@Interaction({
  name: "create",
  requestable: true,
})
@Name("Oidc")
export class CreateInteraction implements InteractionMethods {
  @Constant("env")
  env: Env;

  @Inject() accounts: OidcAccountService;
  @Inject() oidc: OidcProvider;
  @InjectService("ICustomerService") customerService: ICustomerService;

  checks: () => any[];

  async $onCreate() {
    const { interactionPolicy } = await import("oidc-provider");
    const { Check } = interactionPolicy;

    this.checks = () => [
      (ctx) => {
        const { oidc } = ctx;

        return {
          ...(oidc.params.max_age === undefined
            ? undefined
            : { max_age: oidc.params.max_age }),
          ...(oidc.params.id_token_hint === undefined
            ? undefined
            : { id_token_hint: oidc.params.id_token_hint }),
        };
      },

      new Check("no_session", "End-User authentication is required", (ctx) => {
        const { oidc } = ctx;
        if (oidc.session?.accountId) {
          return NeedPrompt.NO_NEED_TO_PROMPT;
        }

        return NeedPrompt.REQUEST_PROMPT;
      }),

      new Check(
        "max_age",
        "End-User authentication could not be obtained",
        (ctx) => {
          const { oidc } = ctx;
          if (oidc.params?.max_age === undefined) {
            return NeedPrompt.NO_NEED_TO_PROMPT;
          }

          if (!oidc.session?.accountId) {
            return NeedPrompt.REQUEST_PROMPT;
          }

          if (
            oidc.session.past(Number(oidc.params.max_age)) &&
            (!ctx.oidc.result || !ctx.oidc.result.login)
          ) {
            return NeedPrompt.REQUEST_PROMPT;
          }

          return NeedPrompt.NO_NEED_TO_PROMPT;
        },
      ),
    ];
  }

  @Vite()
  async $prompt(@OidcCtx() oidcCtx: OidcCtx) {
    await oidcCtx.checkClientId();

    const customer = await this.customerService.getByClientId(
      oidcCtx.params["client_id"],
    );

    await customer?.settings.init();

    const profileSchema = customer?.settings.find(
      (setting) => setting.name === "profile",
    );

    return oidcCtx.interactionPrompt({
      title: "Register",
      flash: false,
      profileSchema: profileSchema?.schema,
      prompt: "create",
    });
  }

  @Post("/register")
  @Vite()
  async register(@BodyParams() payload: RegisterPayload) {
    console.log(payload);
    throw new Error("Not implemented");
  }
}
