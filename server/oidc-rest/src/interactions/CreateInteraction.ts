import { OidcException } from "@domain/oidc";
import { ICustomerService } from "@domain/oidc/interfaces";
import { InjectService } from "@module/infra";
import { ViteRemix } from "@module/vite-remix";
import { $log, BodyParams, Inject, Post } from "@tsed/common";
import { Env } from "@tsed/core";
import { Constant } from "@tsed/di";
import {
  Interaction,
  InteractionMethods,
  OidcCtx,
  OidcProvider,
  Prompt,
} from "@tsed/oidc-provider";
import { JsonSchemaObject, Name } from "@tsed/schema";
import { RegisterPayload } from "../dto/RegisterPayload";
import { OidcAccountService } from "../services";

@Interaction({
  name: "create",
  requestable: true,
})
@Name("Oidc")
export class CreateInteraction implements InteractionMethods {
  @Constant("env") env: Env;

  @Inject() accounts: OidcAccountService;
  @Inject() provider: OidcProvider;
  @Inject() prompt: Prompt;

  @InjectService("ICustomerService") customerService: ICustomerService;

  checks: () => any[];

  async $onCreate(prompt: any) {
    const { interactionPolicy } = await import("oidc-provider");
    this.checks = () => [
      new interactionPolicy.Check(
        "no_session",
        "End-User authentication is required",
        (ctx) => {
          const { oidc } = ctx;

          if (oidc.session?.accountId) {
            // @ts-ignore
            return Check.NO_NEED_TO_PROMPT;
          }

          // @ts-ignore
          return Check.REQUEST_PROMPT;
        },
      ),
    ];
  }

  @ViteRemix("create")
  async $prompt(@OidcCtx() oidcCtx: OidcCtx) {
    await oidcCtx.checkClientId();

    const customer = await this.customerService.getByClientId(
      oidcCtx.params.clientId,
    );

    const profileSchemas: JsonSchemaObject = {
      type: "object",
      title: "Profile",
      properties: customer?.profileTemplate.reduce(
        (acc, curr) => {
          // @ts-ignore
          acc[curr.name] = curr.schema;
          return acc;
        },
        {} as { [key: string]: JsonSchemaObject },
      ),
    };

    return oidcCtx.interactionPrompt({
      title: "Register",
      flash: false,
      profileSchemas: profileSchemas,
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
