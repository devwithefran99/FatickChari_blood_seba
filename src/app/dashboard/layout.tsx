import type { Metadata } from "next";
import DashboardShell from "@/components/dashboard/DashboardShell";
import type { Role } from "@/lib/constants";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { name, email, image, role } = await requireUser();
  return (
    <DashboardShell user={{ name, email, image, role: role as Role }}>{children}</DashboardShell>
  );
}
