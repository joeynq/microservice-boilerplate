import { IMemberService } from "@domain/wip/interfaces";
import {
  BaseWebhook,
  InjectService,
  Webhook,
  WebhookEvent,
} from "@module/infra";
import { ensure } from "@shared/utils/ensure";
import { LogtoEventType } from "../consts/LogtoEventType";
import { LogtoWebhookEvent } from "../models/LogtoWebhookEvent";

@Webhook("members")
export class MemberWebhook extends BaseWebhook {
  @InjectService(IMemberService)
  private memberService: IMemberService;

  @WebhookEvent<LogtoWebhookEvent>(
    (data) => data.event === LogtoEventType.PostRegister,
  )
  async createMember(event: LogtoWebhookEvent) {
    ensure(event.userId, "User id is required");
    await this.memberService.createMember({
      email: event.user?.primaryEmail,
      identifier: event.userId,
    });
  }
}
