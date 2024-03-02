import { JWTVerifyOptions, createRemoteJWKSet, jwtVerify } from "jose";

type WellknownDocument = {
  jwks_uri: string;
};

export type JwkTokenConfig = {
  issuer: string;
};

declare global {
  namespace TsED {
    interface Configuration {
      jwkToken?: JwkTokenConfig;
    }
  }
}

export class JwkService {
  protected jwks: ReturnType<typeof createRemoteJWKSet>;

  constructor(private issuer: string) {}

  async init() {
    this.jwks = await this.fetchJwks(this.issuer);
  }

  private async fetchJwks(issuer: string) {
    const wellknownUrl = `${issuer}/.well-known/openid-configuration`;
    const discovery = (await fetch(wellknownUrl)).json();
    const wellknown = (await discovery) as WellknownDocument;
    const jwksUri = wellknown.jwks_uri;
    return createRemoteJWKSet(new URL(jwksUri));
  }

  verify<Payload>(token: string, options?: JWTVerifyOptions) {
    return jwtVerify<Payload>(token, this.jwks, {
      ...options,
      issuer: this.issuer,
    });
  }
}
