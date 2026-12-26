import Link from "next/link";
import CompatibilityPicker from "./CompatibilityPicker";

export default function Hero() {
  return (
    <section className="bg-primary text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.150fr_1fr] lg:py-20">
        <div>
          <h1 className="text-5xl leading-[1.050] font-extrabold sm:text-6xl">
            Find a blood donor in your own upazila
          </h1>
          <p className="text-secondary mt-5 max-w-lg text-lg leading-relaxed sm:text-xl">
            Search registered donors by blood group and area, or post a request that nearby donors
            can answer.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/register" className="btn btn-lg bg-white text-primary border-white">
              Join as a donor
            </Link>
            <Link href="/search" className="btn btn-lg btn-outline border-white/60 text-white hover:bg-white/10">
              Search donors
            </Link>
          </div>
        </div>
        <CompatibilityPicker />
      </div>
    </section>
  );
}
