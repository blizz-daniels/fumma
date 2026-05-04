export type AppRole = "ADMIN" | "FINANCE_OFFICER" | "MEMBER";

const roleAccessMap: Record<string, AppRole[]> = {
  "/admin": ["ADMIN"],
  "/finance": ["ADMIN", "FINANCE_OFFICER"],
  "/dashboard": ["ADMIN", "FINANCE_OFFICER", "MEMBER"]
};

export function hasRequiredRole(role: AppRole | undefined, allowedRoles: AppRole[]): boolean {
  if (!role) return false;
  return allowedRoles.includes(role);
}

export function canAccessPath(pathname: string, role: AppRole | undefined): boolean {
  for (const [prefix, allowedRoles] of Object.entries(roleAccessMap)) {
    if (pathname.startsWith(prefix)) {
      return hasRequiredRole(role, allowedRoles);
    }
  }
  return true;
}
