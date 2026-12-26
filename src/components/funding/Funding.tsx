"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { HandCoins } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import Notice from "@/components/ui/Notice";
import Pagination from "@/components/ui/Pagination";
import { api } from "@/lib/api";
import { formatTaka, formatTimestamp } from "@/lib/format";
import type { Fund, Page } from "@/lib/types";
import GiveFundModal from "./GiveFundModal";

/** `sessionId` is set when Stripe sends the visitor back after a payment. */
export default function Funding({ sessionId }: { sessionId?: string }) {
  const [page, setPage] = useState(1);
  const [giving, setGiving] = useState(false);
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data, error, isPending, refetch } = useQuery({
    queryKey: ["funds", page],
    queryFn: () => api<Page<Fund>>(`/funds?page=${page}&limit=10`),
    placeholderData: keepPreviousData,
  });

  const { mutate: confirm } = useMutation({
    mutationFn: (id: string) =>
      api("/funds/confirm", { method: "POST", body: { sessionId: id } }),
    onSuccess: () => {
      toast.success("Thank you. Your fund was received.");
      router.replace("/funding");
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: ["funds"] }),
        queryClient.invalidateQueries({ queryKey: ["stats"] }),
      ]);
    },
    onError: (err) => toast.error(`${err.message} Reload this page to check again.`),
  });

  // Strict Mode runs effects twice in development; the ref keeps it to one request.
  const confirmed = useRef<string>(undefined);
  useEffect(() => {
    if (!sessionId || confirmed.current === sessionId) return;
    confirmed.current = sessionId;
    confirm(sessionId);
  }, [sessionId, confirm]);

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold">Funding</h1>
          <p className="mt-2 text-lg">People who help keep this service running.</p>
        </div>
        <button className="btn btn-primary btn-lg" onClick={() => setGiving(true)}>
          <HandCoins size={20} /> Give fund
        </button>
      </div>

      {isPending ? (
        <div className="skeleton h-72" aria-label="Loading funds" />
      ) : error ? (
        <Notice title="Could not load the funds">
          <button className="btn btn-primary" onClick={() => refetch()}>
            Try again
          </button>
        </Notice>
      ) : data.items.length ? (
        <>
          <div className="border-base-300 bg-base-100 rounded-box overflow-x-auto border">
            <table className="table">
              <thead className="text-base-content text-sm">
                <tr>
                  <th>Name</th>
                  <th>Amount</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((fund) => (
                  <tr key={fund.id}>
                    <td className="font-semibold">{fund.name}</td>
                    <td className="tabular-nums">{formatTaka(fund.amount)}</td>
                    <td>{formatTimestamp(fund.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination page={page} pages={data.pages} onChange={setPage} />
        </>
      ) : (
        <Notice title="No funds yet">
          <p>Yours can be the first.</p>
        </Notice>
      )}
      {giving && <GiveFundModal onClose={() => setGiving(false)} />}
    </>
  );
}
