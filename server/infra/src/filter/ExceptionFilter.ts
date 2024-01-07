import { DomainException } from "@domain/shared";
import { PlatformContext, ResponseErrorObject } from "@tsed/common";
import { Catch, ExceptionFilterMethods } from "@tsed/platform-exceptions";

// from(SeeOther).properties({ status: number().required() });

@Catch(Error)
export class ExceptionFilter implements ExceptionFilterMethods {
  catch(exception: Error, ctx: PlatformContext) {
    const { response, logger } = ctx;
    const headers = this.getHeaders(exception);

    if (this.notAnError(exception)) {
      response
        .setHeaders(headers)
        .status((exception as any).status)
        .body("");
      return;
    }

    const error = this.mapError(exception, ctx);

    logger.error({ error });

    response.setHeaders(headers).status(error.status).body(error);
  }

  notAnError(error: any) {
    return error.status && error.status >= 300 && error.status < 400;
  }

  mapError(error: any, ctx: PlatformContext) {
    const commonError = {
      contextId: ctx.id,
      name: error.origin?.name || error.name,
      message: error.message,
      status: error.status || 500,
      errors: this.getErrors(error),
    };
    return error instanceof DomainException
      ? {
          ...commonError,
          ...error.toJSON(),
          status: 422,
        }
      : commonError;
  }

  protected getErrors(error: any) {
    return [error, error.origin]
      .filter(Boolean)
      .reduce((errs, { errors }: ResponseErrorObject) => {
        return [...errs, ...(errors || [])];
      }, []);
  }

  protected getHeaders(error: any) {
    return [error, error.origin]
      .filter(Boolean)
      .reduce((obj, { headers }: ResponseErrorObject) => {
        return {
          ...obj,
          ...(headers || {}),
        };
      }, {});
  }
}
