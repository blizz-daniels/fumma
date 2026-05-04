import { Job } from "bullmq";

type NotificationPayload = {
  channel: "sms" | "email";
  recipient: string;
  subject?: string;
  message: string;
};

export async function notificationJob(job: Job<NotificationPayload>) {
  console.log("[notification job]", job.data);
  // TODO: integrate SMS and email provider here.
}
