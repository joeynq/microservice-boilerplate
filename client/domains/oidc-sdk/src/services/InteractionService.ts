import { BaseService, Params } from "@ui/api";
import { InteractionRoutes, RegisterPayload } from "../generated";

export class InteractionService extends BaseService<InteractionRoutes> {
  register(uid: string, payload: RegisterPayload) {
    return this.api.post("/{uid}/register", { uid }, payload)
  }
}
