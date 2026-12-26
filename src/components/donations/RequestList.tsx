"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import Notice from "@/components/ui/Notice";
import Pagination from "@/components/ui/Pagination";
import { api } from "@/lib/api";
import type { Donation, DonationStatus, Page } from "@/lib/types";
import RequestTable from "./RequestTable";

const filters: { value: DonationStatus | ""; label: string }[] = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "inprogress", label: "In progress" },
  { value: "done", label: "Done" },
  { value: "canceled", label: "Canceled" },
];

type Props = { scope: "mine" | "all"; canManage?: boolean };

export default function RequestList({ scope, canManage }: Props) {
  const [status, setStatus] = useState<DonationStatus | "">("");
  const [page, setPage] = useState(1);
  const path = scope === "mine" ? "/donations/mine" : "/donations";
  const { data, error, isPending, refetch } = useQuery({
    queryKey: ["donations", scope, status, page],
    queryFn: () =>
      api<Page<Donation>>(`${path}?page=${page}&limit=10${status && `&status=${status}`}`),
    placeholderData: keepPreviousData,
  });

  // Deleting the last row of the last page would otherwise leave an empty page.
  if (data && !data.items.length && page > 1 && data.pages < page) setPage(Math.max(1, data.pages));

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        {filters.map(({ value, label }) => (
          <button
            key={label}
            aria-pressed={status === value}
            className={`btn btn-sm ${status === value ? "btn-primary" : ""}`}
            onClick={() => {
              setStatus(value);
              setPage(1);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {isPending ? (
        <div className="skeleton h-72" aria-label="Loading requests" />
      ) : error ? (
        <Notice title="Could not load the requests">
          <button className="btn btn-primary" onClick={() => refetch()}>
            Try again
          </button>
        </Notice>
      ) : data.items.length ? (
        <>
          <RequestTable donations={data.items} canManage={canManage} />
          <Pagination page={page} pages={data.pages} onChange={setPage} />
        </>
      ) : (
        <Notice title={status ? "No requests with this status" : "No donation requests yet"} />
      )}
    </>
  );
}
