"use client";

import { useQuery } from "@tanstack/react-query";
import Notice from "@/components/ui/Notice";
import { api } from "@/lib/api";
import type { Donation } from "@/lib/types";
import RequestForm from "./RequestForm";

type Props = { id: string; user: { id: string; role: string } };

export default function EditRequest({ id, user }: Props) {
  const { data, error, isPending } = useQuery({
    queryKey: ["donations", "one", id],
    queryFn: () => api<Donation>(`/donations/${id}`),
    // A background refetch must not swap the data under a half-edited form.
    staleTime: Infinity,
  });

  if (isPending) return <div className="skeleton h-96" aria-label="Loading request" />;
  if (error) return <Notice title={error.message} />;
  if (data.requesterId !== user.id && user.role !== "admin") {
    return <Notice title="You can only edit your own requests" />;
  }
  return (
    <RequestForm
      donation={data}
      requester={{ name: data.requesterName, email: data.requesterEmail }}
    />
  );
}
