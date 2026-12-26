import { ClipboardList, FilePlus2, House, type LucideIcon } from "lucide-react";
import type { Role } from "@/lib/constants";

type DashboardLink = { href: string; label: string; icon: LucideIcon; roles: Role[] };

export const dashboardLinks: DashboardLink[] = [
  { href: "/dashboard", label: "Overview", icon: House, roles: ["donor", "volunteer", "admin"] },
  {
    href: "/dashboard/my-donation-requests",
    label: "My donation requests",
    icon: ClipboardList,
    roles: ["donor", "volunteer", "admin"],
  },
  {
    href: "/dashboard/create-donation-request",
    label: "Create request",
    icon: FilePlus2,
    roles: ["donor", "volunteer", "admin"],
  },
];
