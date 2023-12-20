import { ServerBuild, createRequestHandler } from "@remix-run/node";
import { unstable_viteServerBuildModuleId } from "@remix-run/dev";
import { Constant, PlatformContext } from "@tsed/common";
import { Inject, Injectable } from "@tsed/di";
import { Writable } from "stream";
import { ViteConfig } from "../interfaces/ViteConfig";
import { ViteRenderContext } from "../interfaces/ViteRenderContext";
import { VITE_SERVER } from "./ViteServer";
import { IncomingHttpHeaders } from "http";

@Injectable()
export class ViteService {
  @Constant("vite", {})
  protected config: ViteConfig;

  @Inject(VITE_SERVER)
  protected server: VITE_SERVER;

  async render(
    viewPath: string,
    { $ctx, ...opts }: { $ctx: PlatformContext } & Record<string, any>,
  ): Promise<string | { pipe(stream: Writable): void } | undefined> {
    const urlOriginal = $ctx.request.url;

    const { data } = $ctx;
    const view = viewPath.replace(".vite", "");

    const pageProps = {
      view,
      ...$ctx.response.locals,
      ...opts,
      ...data,
    };

    const contextProps: ViteRenderContext = {
      host: $ctx.request.host,
      protocol: $ctx.request.protocol,
      method: $ctx.request.method,
      url: urlOriginal,
      secure: $ctx.request.secure,
      headers: $ctx.request.headers,
      session: $ctx.request.session,
      stateSnapshot: this.config.stateSnapshot && this.config.stateSnapshot(),
    };

    const handleRequest = createRequestHandler(
      () =>
        this.server.ssrLoadModule(
          unstable_viteServerBuildModuleId,
        ) as Promise<ServerBuild>,
      process.env.NODE_ENV,
    );

    // console.log(
    //   "handleRequest",
    //   $ctx.request.url === $ctx.request.raw.url,
    //   $ctx.request.url, $ctx.request.raw.url, $ctx.request.raw.originalUrl, $ctx.request.raw.originalURL,
    // );

    const headers = new Headers();

    for (const [key, value] of Object.entries($ctx.request.headers)) {
      headers.set(key, value as string);
    }

    const request = new Request(
      `${$ctx.request.protocol}://${$ctx.request.get("host")}${
        $ctx.request.url
      }`,
      {
        headers,
      },
    );

    try {
      const response = await handleRequest(request, {
        view,
        urlOriginal,
        pageProps,
        contextProps,
      });
      $ctx.response
        .contentType(response.headers.get("content-type") || "text/html")
        .status(response.status);
      return response.text();
    } catch (error: any) {
      $ctx.logger.error({
        event: "VITE_RENDER_ERROR",
        error,
      });
      $ctx.response.status(500);
      return JSON.stringify({
        error: {
          code: "VITE_RENDER_ERROR",
          message: error.message,
          stack: error.stack,
        },
      });
    }
  }
}
