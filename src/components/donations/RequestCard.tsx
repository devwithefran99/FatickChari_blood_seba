import { ArrowRight } from "lucide-react";
import Link from "next/link";
import BloodDrop from "@/components/ui/BloodDrop";
import { dayName, formatDate, formatTime } from "@/lib/format";
import type { DonationSummary } from "@/lib/types";

export default function RequestCard({ donation }: { donation: DonationSummary }) {
  const day = dayName(donation.date);
  const isSoon = day === "Today" || day === "Tomorrow";

  return (
    <article className="border-base-300 bg-base-100 rounded-box flex h-full flex-col border transition duration-200 hover:-translate-y-1 hover:shadow-xl motion-reduce:hover:translate-y-0">
      <div className="flex flex-1 items-center gap-5 p-6">
        <BloodDrop group={donation.bloodGroup} className="h-24" />
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-2xl leading-tight font-bold break-words">
            {donation.recipientName}
          </h3>
          <p className="mt-1.5">
            {donation.upazila}, {donation.district}
          </p>
        </div>
      </div>
      <dl
        className={`mx-6 grid grid-cols-2 rounded-lg px-4 py-3 ${
          isSoon ? "bg-accent/8" : "bg-base-200"
        }`}
      >
        <div>
          <dt className={`text-sm font-semibold ${isSoon ? "text-accent" : ""}`}>{day}</dt>
          <dd className="font-semibold">{formatDate(donation.date)}</dd>
        </div>
        <div>
          <dt className="text-sm">Time</dt>
          <dd className="font-semibold">{formatTime(donation.time)}</dd>
        </div>
      </dl>
      <div className="p-6 pt-5">
        <Link
          href={`/donation-requests/${donation.id}`}
          aria-label={`View request for ${donation.recipientName}`}
          className="btn btn-primary w-full"
        >
          View <ArrowRight size={18} />
        </Link>
      </div>
    </article>
  );
}
