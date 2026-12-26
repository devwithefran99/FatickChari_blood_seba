"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import Field from "@/components/ui/Field";
import Modal from "@/components/ui/Modal";
import { api } from "@/lib/api";
import type { Donation } from "@/lib/types";

type Props = { id: string; user: { name: string; email: string }; onClose: () => void };

export default function DonateModal({ id, user, onClose }: Props) {
  const queryClient = useQueryClient();
  const donate = useMutation({
    mutationFn: () => api<Donation>(`/donations/${id}/donate`, { method: "PATCH" }),
    onSuccess: () => toast.success("Thank you. The requester can now see your name and email."),
    onError: (error) => toast.error(error.message),
    onSettled: () => {
      onClose();
      return queryClient.invalidateQueries({ queryKey: ["donations"] });
    },
  });

  return (
    <Modal title="Confirm your donation" onClose={onClose}>
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          donate.mutate();
        }}
      >
        <Field label="Donor name" htmlFor="donor-name">
          <input id="donor-name" className="input w-full" value={user.name} readOnly />
        </Field>
        <Field label="Donor email" htmlFor="donor-email">
          <input id="donor-email" className="input w-full" value={user.email} readOnly />
        </Field>
        <div className="mt-2 flex justify-end gap-3">
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" disabled={donate.isPending}>
            {donate.isPending ? "Confirming..." : "Confirm donation"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
