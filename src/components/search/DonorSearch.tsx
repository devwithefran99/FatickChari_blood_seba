"use client";

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Avatar from "@/components/ui/Avatar";
import BloodDrop from "@/components/ui/BloodDrop";
import Notice from "@/components/ui/Notice";
import { api } from "@/lib/api";
import type { Donor, DonorQuery } from "@/lib/types";
import DonorFields from "./DonorFields";

/** The search lives in the address, so a result page can be shared or reloaded. */
export default function DonorSearch({ query }: { query: DonorQuery }) {
  const router = useRouter();
  const [form, setForm] = useState(query);
  const isComplete = Boolean(query.bloodGroup && query.district && query.upazila);
  const { data, error, isFetching, refetch } = useQuery({
    queryKey: ["donors", query],
    queryFn: () => api<Donor[]>(`/donors?${new URLSearchParams(query)}`, { auth: false }),
    enabled: isComplete,
  });

  return (
    <>
      <form
        className="bg-base-200 rounded-box grid items-end gap-5 p-6 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto]"
        onSubmit={(event) => {
          event.preventDefault();
          router.push(`/search?${new URLSearchParams(form)}`, { scroll: false });
        }}
      >
        <DonorFields value={form} onChange={setForm} required />
        <button
          className="btn btn-primary px-8 sm:col-span-3 lg:col-span-1"
          disabled={isFetching}
        >
          {isFetching ? "Searching..." : "Search"}
        </button>
      </form>

      <section className="mt-12" aria-live="polite">
        {error ? (
          <Notice title="Could not search for donors">
            <button className="btn btn-primary" onClick={() => refetch()}>
              Try again
            </button>
          </Notice>
        ) : (
          isComplete &&
          data && (
            <>
              <h2 className="mb-6 text-3xl font-bold">
                {query.bloodGroup} donors in {query.upazila}, {query.district}
              </h2>
              {data.length ? (
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {data.map((donor) => (
                    <li
                      key={donor.id}
                      className="border-base-300 rounded-box bg-base-100 flex items-center gap-4 border p-6 transition duration-200 hover:-translate-y-1 hover:shadow-xl motion-reduce:hover:translate-y-0"
                    >
                      <Avatar name={donor.name} src={donor.image} size={64} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-lg font-semibold">{donor.name}</p>
                        <p>
                          {donor.upazila}, {donor.district}
                        </p>
                      </div>
                      <BloodDrop group={donor.bloodGroup} className="h-14" />
                    </li>
                  ))}
                </ul>
              ) : (
                <Notice title="No donors registered here yet">
                  <p>Try a nearby upazila or another blood group the patient can receive.</p>
                </Notice>
              )}
            </>
          )
        )}
      </section>
    </>
  );
}
