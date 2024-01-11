import { ensureTruthy } from "@shared/utils/ensure";
import { isNumberString } from "@shared/utils/number";
import { parse } from "@shared/utils/url";
import {
  ClusterConfiguration,
  registerConnectionProvider,
} from "@tsed/ioredis";
import { PlatformCacheSettings } from "@tsed/platform-cache";
import Redis, { Cluster, RedisOptions } from "ioredis";

type RedisInstance = (RedisOptions | ClusterConfiguration) & {
  redisInstance?: Redis | Cluster;
  sentinelName?: string;
  connectionString: string;
};

export interface UseRedisConfiguration {
  default: RedisInstance;
  [name: string]: RedisInstance;
}

export const useRedis = (
  config: UseRedisConfiguration,
  cache?: { name?: string } & PlatformCacheSettings,
): Partial<TsED.Configuration> => {
  const cacheName = cache?.name || "default";
  return {
    ioredis: Object.entries(config).map(([name, options]) => {
      const {
        protocol = "redis:",
        username,
        password,
        hostname = "localhost",
        port = "6379",
        path = "/",
      } = parse(options.connectionString) || {};

      ensureTruthy(
        protocol === "redis:" || protocol === "rediss:",
        `Invalid redis protocol "${protocol}"`,
      );
      ensureTruthy(isNumberString(port), `Invalid redis port "${port}"`);

      return {
        name,
        cache: cacheName === name,
        db: path === "/" ? 0 : parseInt(path.slice(1)),
        host: hostname,
        password,
        port: parseInt(port),
        username,
        ...options,
      };
    }),
    cache,
  };
};

export const REDIS_CONNECTION = Symbol.for("REDIS_CONNECTION");
export type REDIS_CONNECTION = Redis;

registerConnectionProvider({
  provide: REDIS_CONNECTION,
  name: "default",
});
