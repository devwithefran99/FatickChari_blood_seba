import type { Metadata } from "next";
import PendingRequests from "@/components/donations/PendingRequests";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Donation requests" };

export default function DonationRequestsPage() {
  return (
    <div className="wrap py-14 lg:py-20">
      <PageHeader
        title="Donation requests"
        description="These patients are still waiting for a donor."
      />
      <PendingRequests limit={9} paginated />
    </div>
  );
}
