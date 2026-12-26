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
    <aside className="bg-neutral text-neutral-content flex min-h-full w-72 flex-col gap-10 p-5">
      <span className="px-2 pt-2 text-white">
        <Logo />
      </span>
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
                  className="flex items-center gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-white/5 hover:text-white aria-[current=page]:bg-white/10 aria-[current=page]:font-semibold aria-[current=page]:text-white"
                >
                  <Icon size={20} /> {label}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
      <Link href="/" className="flex items-center gap-3 px-3 py-3 hover:text-white">
        <ArrowLeft size={18} /> Back to site
      </Link>
    </aside>
  );
}
