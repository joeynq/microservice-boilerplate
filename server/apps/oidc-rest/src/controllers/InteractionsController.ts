import { Get, PathParams } from "@tsed/common";
import { Interactions, OidcCtx } from "@tsed/oidc-provider";
import { Name } from "@tsed/schema";
import {
  AbortInteraction,
  ConsentInteraction,
  CreateInteraction,
  LoginInteraction,
} from "../interactions";

@Name("Oidc")
@Interactions({
  path: "/interaction/:uid",
  children: [
    CreateInteraction,
    LoginInteraction,
    ConsentInteraction,
    AbortInteraction,
  ],
})
export class InteractionsController {
  @Get("/:interaction?")
  async promptInteraction(
    @PathParams("interaction") interaction: string,
    @OidcCtx() oidcCtx: OidcCtx,
  ) {
    return oidcCtx.runInteraction(interaction);
  }
}
