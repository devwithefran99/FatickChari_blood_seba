"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, Eye, Pencil, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import Modal from "@/components/ui/Modal";
import { api } from "@/lib/api";
import type { Donation } from "@/lib/types";

type Props = { donation: Donation; canManage: boolean };

export default function RequestActions({ donation, canManage }: Props) {
  const [deleting, setDeleting] = useState(false);
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["donations"] });
  const onError = (error: Error) => toast.error(error.message);

  const close = useMutation({
    mutationFn: (status: "done" | "canceled") =>
      api(`/donations/${donation.id}/status`, {
        method: "PATCH",
        body: { status },
      }),
    onSuccess: (_, status) => toast.success(`Request marked as ${status}`),
    onError,
    onSettled: refresh,
  });
  const remove = useMutation({
    mutationFn: () => api(`/donations/${donation.id}`, { method: "DELETE" }),
    onSuccess: () => {
      toast.success("Donation request deleted");
      setDeleting(false);
      return refresh();
    },
    onError,
  });

  const name = donation.recipientName;
  return (
    <div className="flex flex-col items-start gap-1">
      {donation.status === "inprogress" && (
        <div className="flex gap-1">
          <button
            className="btn btn-sm btn-success"
            disabled={close.isPending}
            onClick={() => close.mutate("done")}
          >
            <Check size={16} /> Done
          </button>
          <button
            className="btn btn-sm"
            disabled={close.isPending}
            onClick={() => close.mutate("canceled")}
          >
            <X size={16} /> Cancel
          </button>
        </div>
      )}
      <div className="flex gap-1">
        <Link
          href={`/donation-requests/${donation.id}`}
          className="btn btn-ghost btn-sm btn-square"
          aria-label={`View request for ${name}`}
          title="View"
        >
          <Eye size={18} />
        </Link>
        {canManage && (
          <>
            <Link
              href={`/dashboard/edit-donation-request/${donation.id}`}
              className="btn btn-ghost btn-sm btn-square"
              aria-label={`Edit request for ${name}`}
              title="Edit"
            >
              <Pencil size={18} />
            </Link>
            <button
              className="btn btn-ghost btn-sm btn-square text-error"
              aria-label={`Delete request for ${name}`}
              title="Delete"
              onClick={() => setDeleting(true)}
            >
              <Trash2 size={18} />
            </button>
          </>
        )}
      </div>
      {deleting && (
        <Modal title="Delete this request?" onClose={() => setDeleting(false)}>
          <p>The request for {name} will be removed permanently.</p>
          <div className="mt-6 flex justify-end gap-3">
            <button className="btn" onClick={() => setDeleting(false)}>
              Keep it
            </button>
            <button
              className="btn btn-error"
              disabled={remove.isPending}
              onClick={() => remove.mutate()}
            >
              {remove.isPending ? "Deleting..." : "Delete request"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
