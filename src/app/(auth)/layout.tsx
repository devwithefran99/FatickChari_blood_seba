import { redirect } from "next/navigation";
import Logo from "@/components/ui/Logo";
import { getSession } from "@/lib/session";

export default async function AuthLayout({ children }: { children: React.ReactNode }) {
  if (await getSession()) redirect("/dashboard");

  return (
    <div className="grid min-h-dvh lg:grid-cols-[2fr_3fr]">
      <aside className="bg-neutral hidden flex-col justify-end p-12 text-white lg:flex">
        <p className="font-display max-w-sm text-4xl leading-tight font-bold">
          Someone nearby may need your blood group today.
        </p>
        <p className="text-neutral-content mt-4 max-w-sm text-lg">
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
