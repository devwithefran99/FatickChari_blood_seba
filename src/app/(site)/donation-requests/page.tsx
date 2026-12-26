import type { Metadata } from "next";
import PendingRequests from "@/components/donations/PendingRequests";

export const metadata: Metadata = { title: "Donation requests" };

export default function DonationRequestsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold">Donation requests</h1>
      <p className="mt-2 mb-8 text-lg">These patients are still waiting for a donor.</p>
      <PendingRequests limit={9} paginated />
    </div>
  );
}
