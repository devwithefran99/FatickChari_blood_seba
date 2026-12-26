import Link from "next/link";
import PendingRequests from "@/components/donations/PendingRequests";
import Compatibility from "@/components/home/Compatibility";
import Contact from "@/components/home/Contact";
import Hero from "@/components/home/Hero";
import NextDonation from "@/components/home/NextDonation";

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="wrap py-20 lg:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-bold sm:text-5xl">Needed soonest</h2>
          <Link href="/donation-requests" className="link link-primary text-lg font-medium">
            See all requests
          </Link>
        </div>
        <PendingRequests limit={3} />
      </section>
      <Compatibility />
      <NextDonation />
      <Contact />
    </>
  );
}
