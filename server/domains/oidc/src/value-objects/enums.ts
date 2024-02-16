export enum Group {
  Client = "client",
  Resource = "resource",
}

export enum SigningAlgorithm {
  RS256 = "RS256",
  RS384 = "RS384",
  RS512 = "RS512",
  PS256 = "PS256",
  PS384 = "PS384",
  PS512 = "PS512",
  ES256 = "ES256",
  ES256K = "ES256K",
  ES384 = "ES384",
  ES512 = "ES512",
  EdDSA = "EdDSA",
  HS256 = "HS256",
  HS384 = "HS384",
  HS512 = "HS512",
}

export enum SigningAlgorithmWithNone {
  RS256 = "RS256",
  RS384 = "RS384",
  RS512 = "RS512",
  PS256 = "PS256",
  PS384 = "PS384",
  PS512 = "PS512",
  ES256 = "ES256",
  ES256K = "ES256K",
  ES384 = "ES384",
  ES512 = "ES512",
  EdDSA = "EdDSA",
  HS256 = "HS256",
  HS384 = "HS384",
  HS512 = "HS512",
  None = "none",
}

export enum SubjectTypes {
  Public = "public",
  Pairwise = "pairwise",
}

export enum ClientAuthMethod {
  ClientSecretBasic = "client_secret_basic",
  ClientSecretPost = "client_secret_post",
  ClientSecretJwt = "client_secret_jwt",
  PrivateKeyJwt = "private_key_jwt",
  TlsClientAuth = "tls_client_auth",
  SelfSignedTlsClientAuth = "self_signed_tls_client_auth",
  None = "none",
}

export enum EncryptionAlgValues {
  RsaOaep = "RSA-OAEP",
  RsaOaep256 = "RSA-OAEP-256",
  RsaOaep384 = "RSA-OAEP-384",
  RsaOaep512 = "RSA-OAEP-512",
  EcdhEs = "ECDH-ES",
  EcdhEsA128Kw = "ECDH-ES+A128KW",
  EcdhEsA192Kw = "ECDH-ES+A192KW",
  EcdhEsA256Kw = "ECDH-ES+A256KW",
  A128Kw = "A128KW",
  A192Kw = "A192KW",
  A256Kw = "A256KW",
  A128Gcmkw = "A128GCMKW",
  A192Gcmkw = "A192GCMKW",
  A256Gcmkw = "A256GCMKW",
  Dir = "dir",
}
export enum EncryptionEncValues {
  A128CbcHs256 = "A128CBC-HS256",
  A128Gcm = "A128GCM",
  A192CbcHs384 = "A192CBC-HS384",
  A192Gcm = "A192GCM",
  A256CbcHs512 = "A256CBC-HS512",
  A256Gcm = "A256GCM",
}

export enum CibaDeliveryMode {
  Ping = "ping",
  Poll = "poll",
}

export enum ApplicationType {
  Web = "web",
  Native = "native",
}

export enum GrantType {
  AuthenticationCode = "authorization_code",
  ClientCredentials = "client_credentials",
  RefreshToken = "refresh_token",
  DeviceCode = "urn:ietf:params:oauth:grant-type:device_code",
}

export enum ResponseType {
  Code = "code",
  IdToken = "id_token",
  Code_IdToken = "code id_token",
  IdToken_Token = "id_token token",
  Code_Token = "code token",
  Code_IdToken_Token = "code id_token token",
  None = "none",
}

export enum Scope {
  OpenId = "openid",
  Profile = "profile",
  Email = "email",
  Address = "address",
  Phone = "phone",
  OfflineAccess = "offline_access",
  Ciba = "ciba",
}
