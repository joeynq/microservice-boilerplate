import {
  ClusterConfiguration,
  registerConnectionProvider,
} from "@tsed/ioredis";
import { PlatformCacheSettings } from "@tsed/platform-cache";
import Redis, { Cluster, RedisOptions } from "ioredis";

type RedisInstance = (RedisOptions | ClusterConfiguration) & {
  redisInstance?: Redis | Cluster;
  sentinelName?: string;
  connectionString?: string;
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
      return {
        ...options,
        name,
        cache: cacheName === name,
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
