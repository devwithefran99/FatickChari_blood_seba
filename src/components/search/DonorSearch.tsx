"use client";

import { useQuery } from "@tanstack/react-query";
import { MapPin } from "lucide-react";
import { useState } from "react";
import Avatar from "@/components/ui/Avatar";
import BloodBadge from "@/components/ui/BloodBadge";
import Field from "@/components/ui/Field";
import Notice from "@/components/ui/Notice";
import { api } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/constants";
import { districts, upazilasOf } from "@/lib/locations";
import type { Donor } from "@/lib/types";

type Search = { bloodGroup: string; district: string; upazila: string };

const empty: Search = { bloodGroup: "", district: "", upazila: "" };

export default function DonorSearch() {
  const [form, setForm] = useState(empty);
  const [search, setSearch] = useState<Search | null>(null);
  const { data, error, isFetching, refetch } = useQuery({
    queryKey: ["donors", search],
    queryFn: () => api<Donor[]>(`/donors?${new URLSearchParams(search!)}`, { auth: false }),
    enabled: search !== null,
  });

  return (
    <>
      <form
        className="border-base-300 bg-base-100 rounded-box grid items-end gap-5 border p-6 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto]"
        onSubmit={(event) => {
          event.preventDefault();
          setSearch({ ...form });
        }}
      >
        <Field label="Blood group" htmlFor="bloodGroup">
          <select
            id="bloodGroup"
            required
            className="select w-full"
            value={form.bloodGroup}
            onChange={(event) => setForm({ ...form, bloodGroup: event.target.value })}
          >
            <option value="">Choose one</option>
            {BLOOD_GROUPS.map((group) => (
              <option key={group}>{group}</option>
            ))}
          </select>
        </Field>
        <Field label="District" htmlFor="district">
          <select
            id="district"
            required
            className="select w-full"
            value={form.district}
            onChange={(event) => setForm({ ...form, district: event.target.value, upazila: "" })}
          >
            <option value="">Choose one</option>
            {districts.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </Field>
        <Field label="Upazila" htmlFor="upazila">
          <select
            id="upazila"
            required
            disabled={!form.district}
            className="select w-full"
            value={form.upazila}
            onChange={(event) => setForm({ ...form, upazila: event.target.value })}
          >
            <option value="">{form.district ? "Choose one" : "Choose a district first"}</option>
            {upazilasOf(form.district).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </Field>
        <button className="btn btn-primary sm:col-span-3 lg:col-span-1" disabled={isFetching}>
          {isFetching ? "Searching..." : "Search"}
        </button>
      </form>

      <section className="mt-10" aria-live="polite">
        {error ? (
          <Notice title="Could not search for donors">
            <button className="btn btn-primary" onClick={() => refetch()}>
              Try again
            </button>
          </Notice>
        ) : (
          search &&
          data && (
            <>
              <h2 className="mb-5 text-2xl font-bold">
                {search.bloodGroup} donors in {search.upazila}, {search.district}
              </h2>
              {data.length ? (
                <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {data.map((donor) => (
                    <li
                      key={donor.id}
                      className="border-base-300 bg-base-100 rounded-box flex items-center gap-4 border p-5"
                    >
                      <Avatar name={donor.name} src={donor.image} size={56} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-lg font-semibold">{donor.name}</p>
                        <p className="flex items-center gap-1.5">
                          <MapPin size={16} className="text-primary shrink-0" />
                          {donor.upazila}
                        </p>
                      </div>
                      <BloodBadge group={donor.bloodGroup} />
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
