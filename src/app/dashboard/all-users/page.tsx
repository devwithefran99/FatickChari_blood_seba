import UserTable from "@/components/users/UserTable";
import { requireRole } from "@/lib/session";

export default async function AllUsersPage() {
  const user = await requireRole("admin");
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">All users</h1>
      <UserTable currentUserId={user.id} />
    </>
  );
}
