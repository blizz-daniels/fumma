import { Job } from "bullmq";

type RepaymentPayload = {
  loanId: string;
  scheduleDate: string;
};

export async function repaymentScheduleJob(job: Job<RepaymentPayload>) {
  console.log("[repayment schedule job]", job.data);
  // TODO: compute due repayments and emit notifications.
}
