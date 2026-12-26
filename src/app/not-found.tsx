import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-content-center gap-4 px-4 text-center">
      <h1 className="text-4xl font-bold">We could not find that page</h1>
      <p className="text-lg">The link may be old, or the address may have a typo.</p>
      <Link href="/" className="btn btn-primary mx-auto">
        Go to the home page
      </Link>
    </main>
  );
}
