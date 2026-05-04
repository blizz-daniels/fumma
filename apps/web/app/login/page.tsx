import Link from "next/link";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { loginAction } from "./actions";

export default async function LoginPage({
  searchParams
}: {
  searchParams?: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  const params = (await searchParams) ?? {};
  const callbackUrl = params.callbackUrl ?? "/dashboard";
  const error = params.error ? decodeURIComponent(params.error) : "";

  return (
    <section className="card">
      <h2>Sign In</h2>
      <p>Use your cooperative account to continue.</p>
      {error ? <p style={{ color: "#b91c1c" }}>{error}</p> : null}

      <form action={loginAction} style={{ display: "grid", gap: 12, maxWidth: 380 }}>
        <input type="hidden" name="callbackUrl" value={callbackUrl} />

        <label>
          Email
          <input name="email" type="email" required style={{ width: "100%", padding: 8, marginTop: 4 }} />
        </label>

        <label>
          Password
          <input name="password" type="password" required style={{ width: "100%", padding: 8, marginTop: 4 }} />
        </label>

        <button type="submit" style={{ padding: "10px 14px" }}>
          Sign In
        </button>
      </form>

      <p style={{ marginTop: 16 }}>
        <Link href="/">Back to home</Link>
      </p>
    </section>
  );
}
