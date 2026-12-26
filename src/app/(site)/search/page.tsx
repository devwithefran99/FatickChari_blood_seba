import type { Metadata } from "next";
import DonorSearch from "@/components/search/DonorSearch";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Search donors" };

const text = (value?: string | string[]) => (typeof value === "string" ? value : "");

export default async function SearchPage({ searchParams }: PageProps<"/search">) {
  const params = await searchParams;
  const query = {
    bloodGroup: text(params.bloodGroup),
    district: text(params.district),
    upazila: text(params.upazila),
  };
  return (
    <div className="wrap py-14 lg:py-20">
      <PageHeader
        title="Search donors"
        description="Choose a blood group and the area where blood is needed."
      />
      <DonorSearch query={query} />
    </div>
  );
}
