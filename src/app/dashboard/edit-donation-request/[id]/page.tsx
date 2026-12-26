import EditRequest from "@/components/donations/EditRequest";
import { requireUser } from "@/lib/session";

export default async function EditDonationRequestPage({
  params,
}: PageProps<"/dashboard/edit-donation-request/[id]">) {
  const { id } = await params;
  const user = await requireUser();
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Edit donation request</h1>
      <EditRequest id={id} user={{ id: user.id, role: user.role ?? "donor" }} />
    </>
  );
}
