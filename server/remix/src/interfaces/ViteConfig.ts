import type { Options } from "sirv";
import type { InlineConfig } from "vite";

export interface ViteConfig extends InlineConfig {
  statics?: Omit<Options, "dev">;
  stateSnapshot?(): unknown;
}
