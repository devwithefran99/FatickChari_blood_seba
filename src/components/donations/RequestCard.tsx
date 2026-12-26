import { CalendarDays, Clock, MapPin } from "lucide-react";
import Link from "next/link";
import BloodBadge from "@/components/ui/BloodBadge";
import { formatDate, formatTime } from "@/lib/format";
import type { DonationSummary } from "@/lib/types";

export default function RequestCard({ donation }: { donation: DonationSummary }) {
  return (
    <article className="border-base-300 bg-base-100 rounded-box flex h-full flex-col border p-6">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-bold break-words">{donation.recipientName}</h3>
        <BloodBadge group={donation.bloodGroup} />
      </div>
      <ul className="mt-4 mb-6 grid gap-2">
        <li className="flex items-center gap-2.5">
          <MapPin size={18} className="text-primary shrink-0" />
          {donation.upazila}, {donation.district}
        </li>
        <li className="flex items-center gap-2.5">
          <CalendarDays size={18} className="text-primary shrink-0" />
          {formatDate(donation.date)}
        </li>
        <li className="flex items-center gap-2.5">
          <Clock size={18} className="text-primary shrink-0" />
          {formatTime(donation.time)}
        </li>
      </ul>
      <Link
        href={`/donation-requests/${donation.id}`}
        aria-label={`View request for ${donation.recipientName}`}
        className="btn btn-primary mt-auto"
      >
        View
      </Link>
    </article>
  );
}
