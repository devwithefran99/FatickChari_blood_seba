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
    <ul className="border-base-300 bg-base-100 rounded-box divide-base-300 grid divide-y border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
      {cards.map(({ label, icon: Icon, value }) => (
        <li key={label} className="p-7">
          <p className="flex items-center gap-2 font-medium">
            <Icon size={20} className="text-primary" /> {label}
          </p>
          <p className="font-display mt-4 text-5xl leading-none font-extrabold tabular-nums">
            {value ?? <span className="skeleton inline-block h-11 w-24" />}
          </p>
        </li>
      ))}
    </ul>
  );
}
