import { Enum, Property } from "@tsed/schema";

export class WebhookResponse {
  @Enum("success", "error")
  status: "success" | "error" = "success";

  @Property()
  message?: string;

  constructor({ status, message }: Partial<WebhookResponse> = {}) {
    this.status = status || "success";
    this.message = message;
  }
}
