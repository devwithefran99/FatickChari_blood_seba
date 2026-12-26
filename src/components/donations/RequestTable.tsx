import StatusBadge from "@/components/ui/StatusBadge";
import { formatDate, formatTime } from "@/lib/format";
import type { Donation } from "@/lib/types";
import RequestActions from "./RequestActions";

type Props = { donations: Donation[]; canManage?: boolean };

export default function RequestTable({ donations, canManage = true }: Props) {
  return (
    <div className="border-base-300 bg-base-100 rounded-box overflow-x-auto border">
      <table className="table">
        <thead className="bg-base-200 text-base-content text-sm">
          <tr>
            <th>Recipient</th>
            <th>Location</th>
            <th>Date and time</th>
            <th>Blood group</th>
            <th>Status</th>
            <th>Donor</th>
            <th className="bg-base-200 right-0 md:sticky">Actions</th>
          </tr>
        </thead>
        <tbody>
          {donations.map((donation) => (
            <tr key={donation.id}>
              <td className="min-w-32 font-semibold">{donation.recipientName}</td>
              <td>
                {donation.upazila}, {donation.district}
              </td>
              <td className="whitespace-nowrap">
                {formatDate(donation.date)}
                <br />
                {formatTime(donation.time)}
              </td>
              <td className="text-accent text-base font-bold">{donation.bloodGroup}</td>
              <td>
                <StatusBadge status={donation.status} />
              </td>
              <td>
                {donation.status === "inprogress" && donation.donor ? (
                  <>
                    {donation.donor.name}
                    <br />
                    {donation.donor.email}
                  </>
                ) : (
                  <span aria-label="No donor">-</span>
                )}
              </td>
              <td className="bg-base-100 right-0 md:sticky">
                <RequestActions donation={donation} canManage={canManage} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
