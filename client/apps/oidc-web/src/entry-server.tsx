import { createMemoryHistory } from "@tanstack/react-router";
import { StartServer } from "@tanstack/react-router-server/server";
import ReactDOMServer from "react-dom/server";
import { createRouter } from "./router";
import "./fetch-polyfill";
import "./index.css";

export async function render(url: string, context: any = {}) {
  const router = createRouter();

  const memoryHistory = createMemoryHistory({
    initialEntries: [url],
  });

  router.update({
    history: memoryHistory,
    context: {
      ...router.options.context,
      ...context,
    },
  });

  await router.load();

  const html = ReactDOMServer.renderToString(<StartServer router={router} />);
  return {
    html: `<!DOCTYPE html>${html}`,
    statusCode: router.hasNotFoundMatch() ? 404 : 200,
    contentType: "text/html",
  };
}
