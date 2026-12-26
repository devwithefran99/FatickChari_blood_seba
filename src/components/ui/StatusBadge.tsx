import type { DonationStatus } from "@/lib/types";

const styles: Record<DonationStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-warning/25 text-warning-content" },
  inprogress: { label: "In progress", className: "bg-info/15 text-info" },
  done: { label: "Done", className: "bg-success/15 text-success" },
  canceled: { label: "Canceled", className: "bg-base-300 text-base-content" },
};

export default function StatusBadge({ status }: { status: DonationStatus }) {
  const { label, className } = styles[status];
  return (
    <span className={`rounded-md px-2.5 py-1 text-sm font-semibold whitespace-nowrap ${className}`}>
      {label}
    </span>
  );
}
