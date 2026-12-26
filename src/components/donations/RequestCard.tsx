import Link from "next/link";
import BloodGroupMark from "@/components/ui/BloodGroupMark";
import { formatDate, formatTime, dayName } from "@/lib/format";
import type { DonationSummary } from "@/lib/types";

export default function RequestCard({ donation }: { donation: DonationSummary }) {
  const day = dayName(donation.date);
  const isSoon = day === "Today" || day === "Tomorrow";

  return (
    <article className="border-base-300 hover:border-base-content/40 bg-base-100 rounded-box flex h-full flex-col border p-6 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <BloodGroupMark group={donation.bloodGroup} className="text-6xl" />
        <p className="text-right">
          <span className={`block font-semibold ${isSoon ? "text-accent" : ""}`}>
            {day}
          </span>
          <span className="block">{formatDate(donation.date)}</span>
          <span className="block">{formatTime(donation.time)}</span>
        </p>
      </div>
      <h3 className="mt-8 text-2xl font-bold break-words">{donation.recipientName}</h3>
      <p className="mt-1 mb-6">
        {donation.upazila}, {donation.district}
      </p>
      <Link
        href={`/donation-requests/${donation.id}`}
        aria-label={`View request for ${donation.recipientName}`}
        className="btn btn-outline btn-primary mt-auto"
      >
        View
      </Link>
    </article>
  );
}
