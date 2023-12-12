import { config } from "@domain/auth";
import { Configuration } from "@tsed/di";

const settings: Configuration["mikroOrm"] = [
  {
    contextName: "default",
    ...config,
  },
];

export default settings;
