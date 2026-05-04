import { requireRole } from "@/lib/auth-guards";

export default async function AdminDashboardPage() {
  const session = await requireRole(["ADMIN"]);

  return (
    <section className="card">
      <h2>Admin Dashboard (Protected)</h2>
      <p>Signed in as: {session.user.email}</p>
      <p>Role: {session.user.role}</p>
    </section>
  );
}
