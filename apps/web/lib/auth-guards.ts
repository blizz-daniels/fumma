import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { hasRequiredRole, type AppRole } from "@/lib/rbac";

export async function requireAuth() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  return session;
}

export async function requireRole(allowedRoles: AppRole[]) {
  const session = await requireAuth();
  const role = session.user.role;

  if (!hasRequiredRole(role, allowedRoles)) {
    redirect("/unauthorized");
  }

  return session;
}
