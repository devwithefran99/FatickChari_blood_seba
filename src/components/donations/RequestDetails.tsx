"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import BloodGroupMark from "@/components/ui/BloodGroupMark";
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
    ["Requested by", `${data.requesterName} (${data.requesterEmail})`],
    ...(data.donor ? [["Donor", `${data.donor.name} (${data.donor.email})`]] : []),
  ];
  const isOwn = data.requesterId === user.id;
  const isBlocked = user.status === "blocked";

  return (
    <article className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:gap-16">
      <div>
        <StatusBadge status={data.status} />
        <h1 className="mt-4 text-5xl leading-tight font-extrabold break-words sm:text-6xl">
          {data.recipientName}
        </h1>
        <h2 className="mt-10 text-2xl font-bold">Why blood is needed</h2>
        <p className="mt-3 max-w-prose text-lg leading-relaxed break-words whitespace-pre-line">
          {data.message}
        </p>

        <dl className="divide-base-300 border-base-300 mt-10 divide-y border-y">
          {rows.map(([label, value]) => (
            <div key={label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
              <dt className="font-semibold">{label}</dt>
              <dd className="break-words">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <aside className="bg-base-200 rounded-box h-fit p-8 max-lg:order-first lg:sticky lg:top-26">
        <BloodGroupMark group={data.bloodGroup} className="block text-8xl" />
        <p className="mt-6 text-2xl font-semibold">{formatDate(data.date)}</p>
        <p className="text-lg">{formatTime(data.time)}</p>
        {data.status === "pending" && (
          <div className="mt-8">
            {isOwn ? (
              <p>This is your own request. You will see the donor here once someone answers.</p>
            ) : isBlocked ? (
              <p>Your account is blocked, so you cannot answer requests.</p>
            ) : (
              <button
                className="btn btn-primary btn-lg w-full"
                onClick={() => setConfirming(true)}
              >
                Donate
              </button>
            )}
          </div>
        )}
      </aside>
      {confirming && <DonateModal id={id} user={user} onClose={() => setConfirming(false)} />}
    </article>
  );
}
