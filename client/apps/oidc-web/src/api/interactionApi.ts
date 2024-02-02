import { InteractionService } from "@sdk/oidc";
import { createApi } from "@ui/api";

const api = createApi({ apiEndpoint: 'http://localhost:8080/interaction' })
export const interactionApi = new InteractionService(api);