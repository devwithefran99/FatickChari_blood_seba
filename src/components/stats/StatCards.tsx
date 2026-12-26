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
    <ul className="grid gap-5 sm:grid-cols-3">
      {cards.map(({ label, icon: Icon, value }) => (
        <li key={label} className="border-base-300 bg-base-100 rounded-box border p-6">
          <Icon size={28} className="text-primary" />
          <p className="font-display mt-4 text-4xl font-bold">
            {value ?? <span className="skeleton inline-block h-9 w-24" />}
          </p>
          <p className="mt-1">{label}</p>
        </li>
      ))}
    </ul>
  );
}
