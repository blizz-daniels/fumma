import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FUMMA Staff Coop Platform",
  description: "Membership, loan management, and financial reporting platform"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <main>
          <header className="card">
            <h1>FUMMA Staff Coop</h1>
            <p>Membership, Loans, Reporting, Notifications</p>
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}
