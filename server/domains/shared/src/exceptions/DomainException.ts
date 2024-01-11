export abstract class DomainException extends Error {
  abstract errCode: string;
  abstract domain: string;

  toJSON() {
    return {
      errCode: this.errCode,
      domain: this.domain,
    };
  }
}
