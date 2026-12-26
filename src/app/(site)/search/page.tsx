import type { Metadata } from "next";
import DonorSearch from "@/components/search/DonorSearch";

export const metadata: Metadata = { title: "Search donors" };

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-bold">Search donors</h1>
      <p className="mt-2 mb-8 text-lg">Choose a blood group and the area where blood is needed.</p>
      <DonorSearch />
    </div>
  );
}
