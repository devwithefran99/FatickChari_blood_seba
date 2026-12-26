import Link from "next/link";
import PendingRequests from "@/components/donations/PendingRequests";
import Contact from "@/components/home/Contact";
import Hero from "@/components/home/Hero";
import NextDonation from "@/components/home/NextDonation";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-bold">Needed soonest</h2>
          <Link href="/donation-requests" className="link link-primary text-lg font-medium">
            See all requests
          </Link>
        </div>
        <PendingRequests limit={3} />
      </section>
      <NextDonation />
      <Contact />
    </>
  );
}
