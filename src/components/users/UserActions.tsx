"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { EllipsisVertical } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import Modal from "@/components/ui/Modal";
import { api } from "@/lib/api";
import type { User } from "@/lib/types";

type Action = { label: string; question: string; path: "role" | "status"; value: string };

const actionsFor = (user: User): Action[] => [
  user.status === "active"
    ? { label: "Block", question: `Block ${user.name}?`, path: "status", value: "blocked" }
    : { label: "Unblock", question: `Unblock ${user.name}?`, path: "status", value: "active" },
  ...(user.role === "donor"
    ? [
        {
          label: "Make volunteer",
          question: `Make ${user.name} a volunteer?`,
          path: "role" as const,
          value: "volunteer",
        },
      ]
    : []),
  ...(user.role !== "admin"
    ? [
        {
          label: "Make admin",
          question: `Make ${user.name} an admin?`,
          path: "role" as const,
          value: "admin",
        },
      ]
    : []),
];

export default function UserActions({ user }: { user: User }) {
  const [action, setAction] = useState<Action | null>(null);
  const queryClient = useQueryClient();
  const change = useMutation({
    mutationFn: ({ path, value }: Action) =>
      api(`/users/${user.id}/${path}`, { method: "PATCH", body: { [path]: value } }),
    onSuccess: () => {
      toast.success(`${user.name} was updated`);
      setAction(null);
      return Promise.all([
        queryClient.invalidateQueries({ queryKey: ["users"] }),
        queryClient.invalidateQueries({ queryKey: ["stats"] }),
      ]);
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <>
      <button
        type="button"
        className="btn btn-ghost btn-sm btn-square"
        aria-label={`Actions for ${user.name}`}
        popoverTarget={`actions-${user.id}`}
        style={{ anchorName: `--actions-${user.id}` } as React.CSSProperties}
      >
        <EllipsisVertical size={18} />
      </button>
      {/* A popover sits above the page, so the scrolling table cannot cut it off. */}
      <ul
        id={`actions-${user.id}`}
        popover="auto"
        className="dropdown dropdown-end menu bg-base-100 rounded-box border-base-300 w-48 border p-2 shadow-lg"
        style={{ positionAnchor: `--actions-${user.id}` } as React.CSSProperties}
      >
        {actionsFor(user).map((item) => (
          <li key={item.label}>
            <button
              type="button"
              popoverTarget={`actions-${user.id}`}
              popoverTargetAction="hide"
              onClick={() => setAction(item)}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      {action && (
        <Modal title={action.question} onClose={() => setAction(null)}>
          <p>{user.email}</p>
          <div className="mt-6 flex justify-end gap-3">
            <button className="btn" onClick={() => setAction(null)}>
              Cancel
            </button>
            <button
              className={`btn ${action.value === "blocked" ? "btn-error" : "btn-primary"}`}
              disabled={change.isPending}
              onClick={() => change.mutate(action)}
            >
              {change.isPending ? "Saving..." : action.label}
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
