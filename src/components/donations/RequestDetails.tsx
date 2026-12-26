"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import BloodBadge from "@/components/ui/BloodBadge";
import Notice from "@/components/ui/Notice";
import StatusBadge from "@/components/ui/StatusBadge";
import { api } from "@/lib/api";
import { formatDate, formatTime } from "@/lib/format";
import type { Donation } from "@/lib/types";
import DonateModal from "./DonateModal";

type Props = { id: string; user: { id: string; name: string; email: string; status: string } };

export default function RequestDetails({ id, user }: Props) {
  const [confirming, setConfirming] = useState(false);
  const { data, error, isPending } = useQuery({
    queryKey: ["donations", "one", id],
    queryFn: () => api<Donation>(`/donations/${id}`),
  });

  if (isPending) return <div className="skeleton h-96" aria-label="Loading request" />;
  if (error) return <Notice title={error.message} />;

  const rows = [
    ["Hospital", data.hospital],
    ["Address", data.address],
    ["Area", `${data.upazila}, ${data.district}`],
    ["Date", formatDate(data.date)],
    ["Time", formatTime(data.time)],
    ["Requested by", `${data.requesterName} (${data.requesterEmail})`],
    ...(data.donor ? [["Donor", `${data.donor.name} (${data.donor.email})`]] : []),
  ];
  const isOwn = data.requesterId === user.id;
  const isBlocked = user.status === "blocked";

  return (
    <article className="border-base-300 bg-base-100 rounded-box border p-6 sm:p-10">
      <header className="flex items-start justify-between gap-6">
        <div>
          <h1 className="mb-3 text-4xl font-bold break-words">{data.recipientName}</h1>
          <StatusBadge status={data.status} />
        </div>
        <BloodBadge group={data.bloodGroup} />
      </header>

      <dl className="divide-base-300 border-base-300 my-8 divide-y border-y">
        {rows.map(([label, value]) => (
          <div key={label} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
            <dt className="font-semibold">{label}</dt>
            <dd className="break-words">{value}</dd>
          </div>
        ))}
      </dl>

      <h2 className="text-xl font-bold">Why blood is needed</h2>
      <p className="mt-2 max-w-prose leading-relaxed break-words whitespace-pre-line">
        {data.message}
      </p>

      {data.status === "pending" && (
        <div className="mt-8">
          {isOwn ? (
            <p>This is your own request. You will see the donor here once someone answers.</p>
          ) : isBlocked ? (
            <p>Your account is blocked, so you cannot answer requests.</p>
          ) : (
            <button className="btn btn-primary btn-lg" onClick={() => setConfirming(true)}>
              Donate
            </button>
          )}
        </div>
      )}
      {confirming && <DonateModal id={id} user={user} onClose={() => setConfirming(false)} />}
    </article>
  );
}
