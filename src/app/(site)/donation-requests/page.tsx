import type { Metadata } from "next";
import Link from "next/link";
import PendingRequests from "@/components/donations/PendingRequests";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Donation requests" };

export default function DonationRequestsPage() {
  return (
    <div className="wrap py-14 lg:py-20">
      <PageHeader
        title="Donation requests"
        description="These patients are still waiting for a donor."
      >
        <Link href="/dashboard/create-donation-request" className="btn btn-primary btn-lg">
          Request blood
        </Link>
      </PageHeader>
      <PendingRequests limit={9} paginated />
    </div>
  );
}
