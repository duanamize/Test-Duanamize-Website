import { Activity, Building2, Headset, ReceiptText, Target, type LucideIcon } from "lucide-react";

/** Pick a symbol that matches a trust badge's meaning (no generic ticks). */
export function badgeIcon(label: string): LucideIcon {
  const l = label.toLowerCase();
  if (l.includes("fortune")) return Building2;
  if (l.includes("pricing")) return ReceiptText;
  if (l.includes("support")) return Headset;
  if (l.includes("uptime")) return Activity;
  return Target;
}
