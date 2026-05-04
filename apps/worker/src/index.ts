import { createNotificationWorker, createRepaymentWorker } from "./queues";
import { notificationJob } from "./jobs/notification.job";
import { repaymentScheduleJob } from "./jobs/loanSchedule.job";

function startWorkers() {
  createNotificationWorker(notificationJob);
  createRepaymentWorker(repaymentScheduleJob);
  console.log("Worker started: notifications + repayment-schedules");
}

startWorkers();
