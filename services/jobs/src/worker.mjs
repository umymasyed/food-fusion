import { worker } from "./queue.mjs";
const jobs = worker();
jobs.on("completed", (job) => console.info("Demo reminder processed", job.id));
jobs.on("error", (e) => console.error(e.message));
for (const sig of ["SIGINT", "SIGTERM"])
  process.once(sig, async () => {
    await jobs.close();
  });
