import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Log in" };

/** Only paths on this site are followed, so a crafted link cannot send people elsewhere. */
function safePath(next: string | string[] | undefined) {
  return typeof next === "string" && /^\/(?![/\\])/.test(next) ? next : "/dashboard";
}

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { next } = await searchParams;
  return (
    <>
      <h1 className="mb-10 text-5xl font-extrabold">Log in</h1>
      <LoginForm next={safePath(next)} />
    </>
  );
}
