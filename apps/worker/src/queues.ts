import IORedis from "ioredis";
import { Queue, Worker } from "bullmq";

const connection = new IORedis(process.env.REDIS_URL ?? "redis://localhost:6379", {
  maxRetriesPerRequest: null
});

export const notificationQueue = new Queue("notifications", { connection });
export const repaymentQueue = new Queue("repayment-schedules", { connection });

export function createNotificationWorker(processor: Parameters<typeof Worker>[2]) {
  return new Worker("notifications", processor, { connection });
}

export function createRepaymentWorker(processor: Parameters<typeof Worker>[2]) {
  return new Worker("repayment-schedules", processor, { connection });
}
