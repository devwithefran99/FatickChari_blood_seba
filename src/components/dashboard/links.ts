import { House, type LucideIcon } from "lucide-react";
import type { Role } from "@/lib/constants";

type DashboardLink = { href: string; label: string; icon: LucideIcon; roles: Role[] };

export const dashboardLinks: DashboardLink[] = [
  { href: "/dashboard", label: "Overview", icon: House, roles: ["donor", "volunteer", "admin"] },
];
