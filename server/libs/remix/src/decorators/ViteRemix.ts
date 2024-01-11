import { View } from "@tsed/schema";

export function ViteRemix(path?: string) {
  return View(`${path || "*"}.vite`);
}
