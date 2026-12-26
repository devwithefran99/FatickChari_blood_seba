import RecentRequests from "@/components/donations/RecentRequests";
import RequestTrend from "@/components/stats/RequestTrend";
import StatCards from "@/components/stats/StatCards";
import BloodBadge from "@/components/ui/BloodBadge";
import { requireUser } from "@/lib/session";

export default async function DashboardHome() {
  const user = await requireUser();
  return (
    <div className="grid gap-6">
      <section className="bg-base-100 rounded-box border-base-300 flex items-center justify-between gap-6 border p-6 sm:p-8">
        <div className="min-w-0">
          <h1 className="text-3xl font-bold break-words">Welcome, {user.name}</h1>
          <p className="mt-2 text-lg">
            {user.upazila}, {user.district}
          </p>
        </div>
        <BloodBadge group={user.bloodGroup} />
      </section>
      {user.role === "donor" ? (
        <RecentRequests />
      ) : (
        <>
          <StatCards />
          <RequestTrend />
        </>
      )}
    </div>
  );
}
