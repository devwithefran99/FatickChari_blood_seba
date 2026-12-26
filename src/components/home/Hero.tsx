"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import DistrictMap from "@/components/map/DistrictMap";
import DonorFields from "@/components/search/DonorFields";
import { upazilasOf } from "@/lib/locations";

const actions = [
  { href: "/register", label: "Join as a donor" },
  { href: "/dashboard/create-donation-request", label: "Request blood" },
];

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState({ bloodGroup: "", district: "Chattogram", upazila: "" });

  return (
    <section className="bg-neutral overflow-hidden text-white">
      <div className="wrap grid items-center gap-x-12 gap-y-10 py-14 lg:grid-cols-[1.350fr_1fr] lg:py-16">
        <div>
          <h1 className="max-w-2xl text-5xl leading-[1.020] font-extrabold sm:text-7xl">
            Find a blood donor in your own upazila
          </h1>
          <p className="text-neutral-content mt-6 max-w-lg text-lg leading-relaxed sm:text-xl">
            Search registered donors by blood group and area, or post a request that nearby donors
            can answer.
          </p>

          <form
            className="bg-base-100 text-base-content rounded-box mt-10 grid gap-5 p-5 sm:grid-cols-3 sm:p-6"
            onSubmit={(event) => {
              event.preventDefault();
              router.push(`/search?${new URLSearchParams(query)}`);
            }}
          >
            <DonorFields value={query} onChange={setQuery} />
            <button className="btn btn-primary btn-lg sm:col-span-3">Search donors</button>
          </form>

          <div className="mt-6 flex flex-wrap gap-3">
            {actions.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="btn btn-lg border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>

        <figure className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <DistrictMap
            selected={query.district}
            onSelect={(district) => setQuery({ ...query, district, upazila: "" })}
            className="mx-auto h-auto w-full lg:max-h-[42rem]"
          />
          <figcaption className="absolute top-4 right-0 text-right">
            {query.district ? (
              <>
                <span className="font-display block text-2xl font-bold sm:text-3xl">
                  {query.district}
                </span>
                <span className="text-neutral-content">
                  {upazilasOf(query.district).length} upazilas
                </span>
              </>
            ) : (
              <span className="text-neutral-content">Click your district</span>
            )}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
