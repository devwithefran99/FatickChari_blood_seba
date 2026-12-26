import type { Metadata } from "next";
import RequestDetails from "@/components/donations/RequestDetails";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Donation request" };

export default async function DonationRequestPage({
  params,
}: PageProps<"/donation-requests/[id]">) {
  const { id } = await params;
  const user = await requireUser();
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <RequestDetails
        id={id}
        user={{ id: user.id, name: user.name, email: user.email, status: user.status ?? "active" }}
      />
    </div>
  );
}
