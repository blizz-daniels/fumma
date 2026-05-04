import { requireRole } from "@/lib/auth-guards";

export default async function MemberDashboardPage() {
  const session = await requireRole(["ADMIN", "FINANCE_OFFICER", "MEMBER"]);

  return (
    <section className="card">
      <h2>Member Dashboard (Protected)</h2>
      <p>Signed in as: {session.user.email}</p>
      <p>Role: {session.user.role}</p>
    </section>
  );
}
