"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Notice from "@/components/ui/Notice";
import Pagination from "@/components/ui/Pagination";
import { api } from "@/lib/api";
import type { DonationSummary, Page } from "@/lib/types";
import RequestCard from "./RequestCard";

type Props = { limit: number; paginated?: boolean };

export default function PendingRequests({ limit, paginated = false }: Props) {
  const [page, setPage] = useState(1);
  const { data, error, isPending, refetch } = useQuery({
    queryKey: ["donations", "pending", limit, page],
    queryFn: () =>
      api<Page<DonationSummary>>(`/donations/pending?limit=${limit}&page=${page}`, { auth: false }),
    placeholderData: keepPreviousData,
  });

  if (isPending) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Loading requests">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="skeleton h-64" />
        ))}
      </div>
    );
  }
  if (error) {
    return (
      <Notice title="Could not load the requests">
        <button className="btn btn-primary" onClick={() => refetch()}>
          Try again
        </button>
      </Notice>
    );
  }
  if (!data.items.length) return <Notice title="No one is waiting for blood right now" />;

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map((donation) => (
          <li key={donation.id}>
            <RequestCard donation={donation} />
          </li>
        ))}
      </ul>
      {paginated && <Pagination page={page} pages={data.pages} onChange={setPage} />}
    </>
  );
}
