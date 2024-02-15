import { AccountEvents } from "@domain/oidc/events";
import { IMemberService } from "@domain/wip/interfaces";
import {
  BaseWebhook,
  InjectService,
  Webhook,
  WebhookEvent,
} from "@module/infra";
import { OidcWebhookEvent } from "../models";

@Webhook("members")
export class MemberWebhook extends BaseWebhook {
  @InjectService(IMemberService)
  private memberService: IMemberService;

  @WebhookEvent<OidcWebhookEvent>(
    (event) => event.action === AccountEvents.AccountCreated,
  )
  async createMember(event: OidcWebhookEvent) {
    await this.memberService.createMember({
      email: event.payload.email,
      firstName: event.payload.given_name,
      lastName: event.payload.family_name,
      identifier: event.account_impact,
    });
  }

  @WebhookEvent<OidcWebhookEvent>(
    (event) => event.action === AccountEvents.AccountUpdated,
  )
  async updateMember(event: OidcWebhookEvent) {
    const member = await this.memberService.getById(event.account_impact);
    if (!member) {
      return;
    }
    await this.memberService.updateMember(member, {
      firstName: event.payload.givenName,
      lastName: event.payload.familyName,
    });
  }
}
