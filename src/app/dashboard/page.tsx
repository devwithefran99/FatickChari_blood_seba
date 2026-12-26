import { requireUser } from "@/lib/session";

export default async function DashboardHome() {
  const user = await requireUser();
  return (
    <section className="bg-base-100 rounded-box border-base-300 flex flex-wrap items-center justify-between gap-6 border p-6 sm:p-8">
      <div>
        <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
        <p className="mt-2 text-lg">
          {user.upazila}, {user.district}
        </p>
      </div>
      <p className="bg-accent grid size-16 place-items-center rounded-full text-xl font-bold text-white">
        {user.bloodGroup}
      </p>
    </section>
  );
}
