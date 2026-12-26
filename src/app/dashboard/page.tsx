import RecentRequests from "@/components/donations/RecentRequests";
import RequestTrend from "@/components/stats/RequestTrend";
import StatCards from "@/components/stats/StatCards";
import BloodGroupMark from "@/components/ui/BloodGroupMark";
import { requireUser } from "@/lib/session";

export default async function DashboardHome() {
  const user = await requireUser();
  return (
    <div className="grid gap-6">
      <header className="mb-4 flex items-end justify-between gap-6">
        <div className="min-w-0">
          <h1 className="text-4xl leading-tight font-extrabold break-words sm:text-5xl">
            Welcome, {user.name}
          </h1>
          <p className="mt-2 text-lg">
            {user.upazila}, {user.district}
          </p>
        </div>
        <BloodGroupMark group={user.bloodGroup} className="text-6xl sm:text-7xl" />
      </header>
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
