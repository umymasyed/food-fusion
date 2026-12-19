import { Queue, Worker } from "bullmq";
export const connection = {
  url: process.env.REDIS_URL || "redis://127.0.0.1:6379",
  maxRetriesPerRequest: null,
};
export const queueName = "ff-reminders";
export function queue(name = queueName) {
  return new Queue(name, {
    connection,
    defaultJobOptions: {
      attempts: 3,
      backoff: { type: "exponential", delay: 1000 },
      removeOnComplete: 500,
      removeOnFail: 1000,
    },
  });
}
export async function schedule(q, { tenant, branch, id, start }) {
  if (
    ![tenant, branch, id].every((v) => /^[a-zA-Z0-9-]+$/.test(v)) ||
    !Number.isSafeInteger(start)
  )
    throw new Error("Invalid reservation");
  for (const minutes of [120, 30]) {
    const delay = start - minutes * 60000 - Date.now();
    if (delay > 0)
      await q.add(
        "reservation",
        { tenant, branch, id, minutes },
        { delay, jobId: [tenant, branch, id, start, minutes].join("_") },
      );
  }
}
export function worker(name = queueName) {
  return new Worker(
    name,
    async (job) => {
      if (job.name !== "reservation") throw new Error("Unsupported job");
      return { preview: true, minutes: job.data.minutes };
    },
    { connection },
  );
}
