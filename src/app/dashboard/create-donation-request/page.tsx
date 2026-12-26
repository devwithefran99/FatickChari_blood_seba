import RequestForm from "@/components/donations/RequestForm";
import Notice from "@/components/ui/Notice";
import { requireUser } from "@/lib/session";

export default async function CreateDonationRequestPage() {
  const user = await requireUser();
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Create donation request</h1>
      {user.status === "blocked" ? (
        <Notice title="Your account is blocked">
          <p>You cannot create donation requests. Contact an admin if this is a mistake.</p>
        </Notice>
      ) : (
        <RequestForm requester={{ name: user.name, email: user.email }} />
      )}
    </>
  );
}
