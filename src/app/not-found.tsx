import Link from "next/link";
import Logo from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-dvh flex-col py-6">
      <Logo />
      <div className="my-auto py-16">
        <h1 className="max-w-2xl text-5xl leading-tight font-extrabold sm:text-7xl">
          We could not find that page
        </h1>
        <p className="mt-5 text-lg">The link may be old, or the address may have a typo.</p>
        <Link href="/" className="btn btn-primary btn-lg mt-8">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
