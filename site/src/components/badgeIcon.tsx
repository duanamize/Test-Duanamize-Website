import { Award, FileBadge, GraduationCap, Target, Users, type LucideIcon } from "lucide-react";

/** Pick a symbol that matches a credential's meaning (no generic ticks). */
export function badgeIcon(label: string): LucideIcon {
  const l = label.toLowerCase();
  if (l.includes("phd")) return GraduationCap;
  if (l.includes("black belt")) return Award;
  if (l.includes("patent")) return FileBadge;
  if (l.includes("scientist")) return Users;
  return Target;
}
