"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import UserMenu from "@/components/layout/UserMenu";
import type { Role } from "@/lib/constants";
import Sidebar from "./Sidebar";

type Props = {
  user: { name: string; email: string; image?: string | null; role: Role };
  children: React.ReactNode;
};

export default function DashboardShell({ user, children }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="drawer lg:drawer-open bg-base-200 min-h-dvh">
      <input
        id="dashboard-menu"
        type="checkbox"
        className="drawer-toggle"
        aria-label="Dashboard menu"
        checked={open}
        onChange={(event) => setOpen(event.target.checked)}
      />
      <div className="drawer-content min-w-0">
        <div className="flex items-center justify-between px-4 pt-4 sm:px-8 lg:justify-end">
          <label htmlFor="dashboard-menu" className="btn btn-ghost btn-square lg:hidden">
            <Menu />
          </label>
          <UserMenu user={user} />
        </div>
        <main className="px-4 mx-auto max-w-7xl pt-4 pb-16 sm:px-8">{children}</main>
      </div>
      <div className="drawer-side z-40">
        <label htmlFor="dashboard-menu" aria-label="Close menu" className="drawer-overlay" />
        <Sidebar role={user.role} onNavigate={() => setOpen(false)} />
      </div>
    </div>
  );
}
