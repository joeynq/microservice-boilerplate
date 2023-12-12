import { IORedisConfiguration } from "@tsed/ioredis";
const config: IORedisConfiguration[] = [
  {
    name: "default",
    // share the Redis connection with @tsed/platform-cache
    cache: true,

    // redis options
    // host: "localhost",
    // port: 6379,
    // username: "...",
    // password: "...",
    // tls: false,
    // db: 0
  },
];

export default config;
