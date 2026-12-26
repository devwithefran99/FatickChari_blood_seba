import RequestList from "@/components/donations/RequestList";
import { requireRole } from "@/lib/session";

export default async function AllDonationRequestsPage() {
  const user = await requireRole("admin", "volunteer");
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">All donation requests</h1>
      <RequestList scope="all" canManage={user.role === "admin"} />
    </>
  );
}
