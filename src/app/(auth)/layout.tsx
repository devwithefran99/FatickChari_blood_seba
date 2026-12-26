import { redirect } from "next/navigation";
import DistrictMap from "@/components/map/DistrictMap";
import Logo from "@/components/ui/Logo";
import { getSession } from "@/lib/session";

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  if (await getSession()) redirect("/dashboard");

  return (
    <div className="grid min-h-dvh lg:grid-cols-[4fr_5fr]">
      <aside className="bg-neutral sticky top-0 hidden h-dvh flex-col justify-end overflow-hidden p-12 text-white lg:flex">
        <DistrictMap
          selected="Chattogram"
          className="absolute top-10 right-6 h-[78%] w-auto"
        />
        <div className="from-neutral absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-50%" />
        <p className="font-display relative max-w-md text-5xl leading-tight font-extrabold">
          Someone nearby may need your blood group today.
        </p>
        <p className="text-neutral-content relative mt-4 max-w-sm text-lg">
          Your profile helps families find you by blood group, district and upazila.
        </p>
      </aside>
      <main className="flex flex-col px-4 py-6 sm:px-10">
        <Logo />
        <div className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center py-10">
          {children}
        </div>
      </main>
    </div>
  );
}
