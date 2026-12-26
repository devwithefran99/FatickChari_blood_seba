"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import Notice from "@/components/ui/Notice";
import { api } from "@/lib/api";
import type { Donation, Page } from "@/lib/types";
import RequestTable from "./RequestTable";

export default function RecentRequests() {
  const { data, error } = useQuery({
    queryKey: ["donations", "recent"],
    queryFn: () => api<Page<Donation>>("/donations/mine?limit=3"),
  });

  if (error) return <Notice title="Could not load your recent requests" />;
  if (!data?.items.length) return null;

  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold">Recent donation requests</h2>
      <RequestTable donations={data.items} />
      <Link href="/dashboard/my-donation-requests" className="btn btn-primary mt-5">
        View my all requests
      </Link>
    </section>
  );
}
