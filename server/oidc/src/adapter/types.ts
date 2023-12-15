export interface ModelEntity {
  _id: string;
  data?: object;
  expiresAt?: Date | undefined;
  consumedAt?: Date | undefined;

  [key: string]: unknown;
}

export type ModelName =
  | "Session"
  | "AccessToken"
  | "AuthorizationCode"
  | "RefreshToken"
  | "DeviceCode"
  | "ClientCredentials"
  | "Client"
  | "InitialAccessToken"
  | "RegistrationAccessToken"
  | "Interaction"
  | "ReplayDetection"
  | "PushedAuthorizationRequest"
  | "Grant"
  | "BackchannelAuthenticationRequest";
