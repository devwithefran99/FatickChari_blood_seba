import { Plus } from "lucide-react";
import Link from "next/link";
import RequestList from "@/components/donations/RequestList";

export default function MyDonationRequestsPage() {
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">My donation requests</h1>
        <Link href="/dashboard/create-donation-request" className="btn btn-primary">
          <Plus size={18} /> Create request
        </Link>
      </div>
      <RequestList scope="mine" />
    </>
  );
}
