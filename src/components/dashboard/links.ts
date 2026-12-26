import { ClipboardList, Droplets, FilePlus2, House, UserRound, Users, type LucideIcon } from "lucide-react";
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
  {
    href: "/dashboard/all-blood-donation-request",
    label: "All donation requests",
    icon: Droplets,
    roles: ["volunteer", "admin"],
  },
  { href: "/dashboard/all-users", label: "All users", icon: Users, roles: ["admin"] },
  {
    href: "/dashboard/profile",
    label: "Profile",
    icon: UserRound,
    roles: ["donor", "volunteer", "admin"],
  },
];
