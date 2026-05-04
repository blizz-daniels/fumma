import { requireRole } from "@/lib/auth-guards";

export default async function FinanceDashboardPage() {
  const session = await requireRole(["ADMIN", "FINANCE_OFFICER"]);

  return (
    <section className="card">
      <h2>Finance Dashboard (Protected)</h2>
      <p>Signed in as: {session.user.email}</p>
      <p>Role: {session.user.role}</p>
    </section>
  );
}
