"use client";

import { useQueryClient } from "@tanstack/react-query";
import { LayoutDashboard, LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Avatar from "@/components/ui/Avatar";
import { clearToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

type Props = { user: { name: string; email: string; image?: string | null } };

export default function UserMenu({ user }: Props) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const logout = async () => {
    const { error } = await authClient.signOut();
    if (error) return toast.error("Could not log out. Please try again.");
    clearToken();
    queryClient.clear();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="dropdown dropdown-end">
      <button type="button" className="btn btn-ghost btn-circle" aria-label="Account menu">
        <Avatar name={user.name} src={user.image} />
      </button>
      <ul className="dropdown-content menu bg-base-100 rounded-box border-base-300 z-20 mt-2 w-60 border p-2 shadow-lg">
        <li className="border-base-300 mb-1 border-b px-3 pt-1 pb-2">
          <span className="pointer-events-none block p-0">
            <span className="block truncate font-semibold">{user.name}</span>
            <span className="block truncate text-sm opacity-70">{user.email}</span>
          </span>
        </li>
        <li>
          <Link href="/dashboard">
            <LayoutDashboard size={18} /> Dashboard
          </Link>
        </li>
        <li>
          <button type="button" onClick={logout}>
            <LogOut size={18} /> Log out
          </button>
        </li>
      </ul>
    </div>
  );
}
