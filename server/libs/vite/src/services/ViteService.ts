import { $log, Constant, PlatformContext } from "@tsed/common";
import { Inject, Injectable } from "@tsed/di";
import { resolve } from "path";
import { Writable } from "stream";
import { ViteConfig } from "../interfaces/ViteConfig";
import { VITE_SERVER } from "./ViteServer";
// @ts-ignore
import type { ViteDevServer } from "vite";

const isProd = process.env.NODE_ENV === "production";

@Injectable()
export class ViteService {
  @Constant("vite", {})
  protected config: ViteConfig;

  @Inject(VITE_SERVER)
  private vite: ViteDevServer;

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

    try {
      const entry = await this.getServerEntry();
      const { render } = entry;

      const { html, statusCode, contentType } = await render(
        urlOriginal,
        pageProps,
      );

      $ctx.response.contentType(contentType).status(statusCode);

      return html;
    } catch (e) {
      !isProd && this.vite.ssrFixStacktrace(e);
      $log.error(e);
      $ctx.response.response.status(500);
      return (e as Error).stack;
    }
  }

  private async getServerEntry(): Promise<{
    render: (
      url: string,
      pageProps: any,
    ) => Promise<{
      html: string;
      statusCode: number;
      contentType: string;
    }>;
  }> {
    return isProd
      ? await import(this.getPath("./dist/server/entry-server.js"))
      : await this.vite.ssrLoadModule(this.getPath("/src/entry-server.tsx"));
  }

  private getPath(file: string) {
    return resolve(this.config.root, file);
  }
}
