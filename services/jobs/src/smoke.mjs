import { queue, worker, schedule } from "./queue.mjs";
import { once } from "node:events";
import assert from "node:assert/strict";
const name = "ff-test-" + crypto.randomUUID();
const q = queue(name),
  w = worker(name);
const timeout = setTimeout(() => process.exit(1), 15000);
try {
  const result = once(w, "completed");
  await schedule(q, {
    tenant: "demo",
    branch: "main",
    id: "sample",
    start: Date.now() + 1800500,
  });
  const [, preview] = await result;
  assert.equal(preview.minutes, 30);
  console.info("Redis + BullMQ delayed job passed");
} finally {
  await w.close();
  await q.obliterate({ force: true });
  await q.close();
  clearTimeout(timeout);
}
