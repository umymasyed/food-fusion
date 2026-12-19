import { Redis } from "ioredis";
import { createAdapter } from "@socket.io/redis-adapter";
export function attachRedis(io, url) {
  const pub = new Redis(url),
    sub = pub.duplicate();
  io.adapter(createAdapter(pub, sub));
  return () => Promise.all([pub.quit(), sub.quit()]);
}
