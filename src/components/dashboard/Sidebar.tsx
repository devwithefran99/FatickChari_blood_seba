"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/ui/Logo";
import type { Role } from "@/lib/constants";
import { dashboardLinks } from "./links";

export default function Sidebar({ role, onNavigate }: { role: Role; onNavigate: () => void }) {
  const pathname = usePathname();

  return (
    <aside className="bg-base-100 border-base-300 flex min-h-full w-68 flex-col gap-6 border-r p-4">
      <Logo />
      <nav aria-label="Dashboard" className="flex-1">
        <ul className="grid gap-1">
          {dashboardLinks
            .filter((link) => link.roles.includes(role))
            .map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onNavigate}
                  aria-current={pathname === href ? "page" : undefined}
                  className="hover:bg-base-200 aria-[current=page]:bg-primary flex items-center gap-3 rounded-lg px-3 py-2.5 aria-[current=page]:text-white"
                >
                  <Icon size={20} /> {label}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
      <Link href="/" className="btn btn-ghost justify-start">
        <ArrowLeft size={18} /> Back to site
      </Link>
    </aside>
  );
}
