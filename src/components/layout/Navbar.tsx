"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/ui/Logo";
import { authClient } from "@/lib/auth-client";
import UserMenu from "./UserMenu";

const publicLinks = [
  { href: "/donation-requests", label: "Donation requests" },
  { href: "/search", label: "Search donors" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const links = session ? [...publicLinks, { href: "/funding", label: "Funding" }] : publicLinks;

  const items = links.map(({ href, label }) => (
    <li key={href}>
      <Link
        href={href}
        aria-current={pathname === href ? "page" : undefined}
        className="hover:bg-base-200 aria-[current=page]:text-primary block rounded-lg px-3 py-2 font-medium aria-[current=page]:font-semibold aria-[current=page]:underline aria-[current=page]:underline-offset-8"
      >
        {label}
      </Link>
    </li>
  ));

  return (
    <header className="border-base-300 bg-base-100 sticky top-0 z-30 border-b">
      <nav className="mx-auto flex h-18 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Logo />
        <ul className="ml-auto hidden gap-1 md:flex">{items}</ul>

        <div className="ml-auto flex items-center gap-2 md:ml-2">
          {isPending ? (
            <span className="skeleton size-10 rounded-full" />
          ) : session ? (
            <UserMenu user={session.user} />
          ) : (
            <Link href="/login" className="btn btn-primary">
              Log in
            </Link>
          )}
          <div className="dropdown dropdown-end md:hidden">
            <button type="button" className="btn btn-ghost btn-square" aria-label="Open menu">
              <Menu />
            </button>
            <ul className="dropdown-content bg-base-100 rounded-box border-base-300 z-20 mt-2 w-56 border p-2 shadow-lg">
              {items}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
