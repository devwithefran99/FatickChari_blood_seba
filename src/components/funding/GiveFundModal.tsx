"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import Field from "@/components/ui/Field";
import Modal from "@/components/ui/Modal";
import { api } from "@/lib/api";
import { formatTaka } from "@/lib/format";

const presets = [200, 500, 1000, 2000];

export default function GiveFundModal({ onClose }: { onClose: () => void }) {
  const [amount, setAmount] = useState("500");
  const checkout = useMutation({
    mutationFn: () =>
      api<{ url: string }>("/funds/checkout", { method: "POST", body: { amount: Number(amount) } }),
    onSuccess: ({ url }) => window.location.assign(url),
    onError: (error) => toast.error(error.message),
  });
  const busy = checkout.isPending || checkout.isSuccess;

  return (
    <Modal title="Give fund" onClose={onClose}>
      <form
        className="grid gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          checkout.mutate();
        }}
      >
        <div className="grid grid-cols-4 gap-2">
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              aria-pressed={amount === String(preset)}
              className={`btn ${amount === String(preset) ? "btn-primary" : ""}`}
              onClick={() => setAmount(String(preset))}
            >
              {formatTaka(preset)}
            </button>
          ))}
        </div>
        <Field label="Amount in taka" htmlFor="amount">
          <input
            id="amount"
            type="number"
            inputMode="numeric"
            required
            min={100}
            max={500000}
            step={1}
            className="input w-full"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </Field>
        <p className="text-sm">You will pay on Stripe&apos;s secure page and then return here.</p>
        <div className="flex justify-end gap-3">
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" disabled={busy}>
            {busy ? "Opening Stripe..." : "Continue to payment"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
