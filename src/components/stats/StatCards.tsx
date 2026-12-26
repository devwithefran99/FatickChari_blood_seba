"use client";

import { useQuery } from "@tanstack/react-query";
import { Droplets, HandCoins, UsersRound } from "lucide-react";
import Notice from "@/components/ui/Notice";
import { api } from "@/lib/api";
import { formatTaka } from "@/lib/format";
import type { Totals } from "@/lib/types";

const number = new Intl.NumberFormat("en-IN");

export default function StatCards() {
  const { data, error } = useQuery({
    queryKey: ["stats", "totals"],
    queryFn: () => api<Totals>("/stats"),
  });
  if (error) return <Notice title={error.message} />;

  const cards = [
    { label: "Total donors", icon: UsersRound, value: data && number.format(data.donors) },
    { label: "Total funding", icon: HandCoins, value: data && formatTaka(data.funding) },
    { label: "Blood donation requests", icon: Droplets, value: data && number.format(data.requests) },
  ];

  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {cards.map(({ label, icon: Icon, value }) => (
        <li
          key={label}
          className="border-base-300 bg-base-100 rounded-box flex items-center gap-5 border p-6 md:max-xl:flex-col md:max-xl:items-start"
        >
          <span className="bg-primary text-primary-content grid size-14 shrink-0 place-items-center rounded-xl">
            <Icon size={26} />
          </span>
          <div>
            <p className="font-display text-4xl leading-none md:max-xl:text-3xl font-extrabold tabular-nums">
              {value ?? <span className="skeleton inline-block h-9 w-24" />}
            </p>
            <p className="mt-2 font-medium">{label}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
