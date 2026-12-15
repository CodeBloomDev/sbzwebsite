export const ROLES = ["admin", "member"] as const;

export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = { admin: "Admin", member: "Member" };

export function isRole(value: unknown): value is Role {
  return ROLES.includes(value as Role);
}

// Members can use every admin panel module except user and role management.
export function canManageUsers(role: Role) {
  return role === "admin";
}
