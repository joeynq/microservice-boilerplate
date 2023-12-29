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
  path: "/interaction/:uid/:name",
  children: [
    CreateInteraction,
    LoginInteraction,
    ConsentInteraction,
    AbortInteraction,
  ],
})
export class InteractionsController {
  @Get("")
  async promptInteraction(
    @PathParams("name") name: string | undefined,
    @OidcCtx() oidcCtx: OidcCtx,
  ) {
    return oidcCtx.runInteraction(name);
  }
}
