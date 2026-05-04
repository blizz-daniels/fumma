"use server";

import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
import { signIn } from "@/auth";

function encodeError(error: string) {
  return encodeURIComponent(error);
}

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const callbackUrl = String(formData.get("callbackUrl") ?? "/dashboard");

  try {
    await signIn("credentials", {
      email,
      password,
      redirectTo: callbackUrl || "/dashboard"
    });
  } catch (error) {
    if (error instanceof AuthError) {
      const message = error.type === "CredentialsSignin" ? "Invalid email or password" : "Authentication failed";
      redirect(`/login?error=${encodeError(message)}`);
    }
    throw error;
  }
}
