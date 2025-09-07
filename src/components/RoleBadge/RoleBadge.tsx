import { useTranslation } from "react-i18next";

import type { UserRole } from "~types/UserRole";
import { Badge } from "~ui/Badge/Badge";

import type { RoleBadgeProps } from "./Rolebadge.types";

const roleColor: Record<UserRole, string> = {
  admin: "bg-purple-100 text-purple-700",
  moderator: "bg-blue-100 text-blue-700",
  user: "",
};

const roleLabel = {
  admin: "roles.admin",
  moderator: "roles.moderator",
  user: "roles.user",
} as const satisfies Record<UserRole, string>;

export function RoleBadge({ role }: RoleBadgeProps) {
  const { t: general } = useTranslation("general");
  const label = general(roleLabel[role]);

  if (!label) return null;

  return <Badge className={roleColor[role]}>{label}</Badge>;
}
