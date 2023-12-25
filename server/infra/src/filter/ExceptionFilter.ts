import { PlatformContext, ResponseErrorObject } from "@tsed/common";
import { Catch, ExceptionFilterMethods } from "@tsed/platform-exceptions";
import { DomainException } from "@domain/shared";

@Catch(Error)
export class ExceptionFilter implements ExceptionFilterMethods {
  catch(exception: Error, ctx: PlatformContext) {
    const { response, logger } = ctx;
    const error = this.mapError(exception, ctx);
    const headers = this.getHeaders(exception);

    logger.error({ error });

    response.setHeaders(headers).status(error.status).body(error);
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
