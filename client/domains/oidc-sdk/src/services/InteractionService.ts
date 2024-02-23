import { BaseService } from "@ui/api";
import {
  InteractionRoutes,
  LoginPayload,
  PromptName,
  RegisterPayload,
} from "../generated";

export class InteractionService extends BaseService<InteractionRoutes> {
  async getInteraction(uid: string, prompt: PromptName) {
    const res = await this.api.post(
      "/{uid}/change-interaction",
      {
        uid,
      },
      { prompt },
    );
    return res.data;
  }
  async register(uid: string, payload: RegisterPayload) {
    const res = await this.api.post("/{uid}/register", { uid }, payload);
    return res.data;
  }

  async login(uid: string, payload: LoginPayload) {
    const res = await this.api.post("/{uid}/login", { uid }, payload);
    return res.data;
  }

  async sendEmailVerification(uid: string, email: string) {
    await this.api.post("/{uid}/resend-verification", { uid }, { email });
  }

  async verifyEmail(uid: string, email: string, password: string) {
    await this.api.post("/{uid}/verify-email", { uid }, { email, password });
  }
}
