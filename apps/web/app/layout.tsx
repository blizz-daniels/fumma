import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { auth, signOut } from "../auth";

export const metadata: Metadata = {
  title: "FUMMA Staff Coop Platform",
  description: "Membership, loan management, and financial reporting platform"
};

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <html lang="en">
      <body>
        <main>
          <header className="card">
            <h1>FUMMA Staff Coop</h1>
            <p>Membership, Loans, Reporting, Notifications</p>
            <nav style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
              <Link href="/">Home</Link>
              <Link href="/dashboard">Member</Link>
              <Link href="/finance">Finance</Link>
              <Link href="/admin">Admin</Link>
              {session?.user ? (
                <form
                  action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/login" });
                  }}
                >
                  <button type="submit">Sign Out</button>
                </form>
              ) : (
                <Link href="/login">Sign In</Link>
              )}
            </nav>
            {session?.user ? <p style={{ marginTop: 8 }}>Signed in as {session.user.email} ({session.user.role})</p> : null}
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}
