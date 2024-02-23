import { useDecorators } from "@tsed/core";
import { Post, Returns } from "@tsed/schema";
import { WebhookResponse } from "../models";

export function WebhookReturn() {
  return useDecorators(Post(""), Returns(200, WebhookResponse));
}
