import type { UserRole } from "~types/UserRole";
import { Badge } from "~ui/Badge/Badge";

import type { RoleBadgeProps } from "./Rolebadge.types";

const roleColor: Record<UserRole, string> = {
  admin: "bg-purple-100 text-purple-700",
  moderator: "bg-blue-100 text-blue-700",
  user: "",
};

const roleLabel: Record<UserRole, string> = {
  admin: "Administrator",
  moderator: "Moderator",
  user: "",
};

export function RoleBadge({ role }: RoleBadgeProps) {
  const label = roleLabel[role];

  if (!label) return null;

  return <Badge className={roleColor[role]}>{label}</Badge>;
}
