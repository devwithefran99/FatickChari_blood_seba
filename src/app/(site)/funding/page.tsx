import type { Metadata } from "next";
import Funding from "@/components/funding/Funding";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Funding" };

export default async function FundingPage({ searchParams }: PageProps<"/funding">) {
  await requireUser();
  const { session_id: sessionId } = await searchParams;
  return (
    <div className="wrap py-14 lg:py-20">
      <Funding sessionId={typeof sessionId === "string" ? sessionId : undefined} />
    </div>
  );
}
