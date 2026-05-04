import Link from "next/link";

export default function HomePage() {
  return (
    <section className="card">
      <h2>Platform Skeleton Ready</h2>
      <p>Auth + RBAC skeleton is now wired for these protected areas:</p>
      <ul>
        <li><Link href="/dashboard">/dashboard</Link> - member, finance, admin</li>
        <li><Link href="/finance">/finance</Link> - finance, admin</li>
        <li><Link href="/admin">/admin</Link> - admin only</li>
      </ul>
      <p>
        Continue implementation with member onboarding, loan workflows, and reporting modules.
      </p>
    </section>
  );
}
