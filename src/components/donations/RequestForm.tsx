"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import Field from "@/components/ui/Field";
import { api } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/constants";
import { todayInDhaka } from "@/lib/format";
import { districts, upazilasOf } from "@/lib/locations";
import type { Donation, DonationInput } from "@/lib/types";

type Values = Omit<DonationInput, "bloodGroup"> & { bloodGroup: string };

type Props = { requester: { name: string; email: string }; donation?: Donation };

const toValues = (donation?: Donation): Values => ({
  recipientName: donation?.recipientName ?? "",
  district: donation?.district ?? "",
  upazila: donation?.upazila ?? "",
  hospital: donation?.hospital ?? "",
  address: donation?.address ?? "",
  bloodGroup: donation?.bloodGroup ?? "",
  date: donation?.date ?? "",
  time: donation?.time ?? "",
  message: donation?.message ?? "",
});

const filled = (message: string) => (value: string) => value.trim() !== "" || message;

/** Creates a request, or updates one when `donation` is given. */
export default function RequestForm({ requester, donation }: Props) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<Values>({ defaultValues: toValues(donation) });
  const district = useWatch({ control, name: "district" });

  const save = useMutation({
    mutationFn: (values: Values) =>
      donation
        ? api<Donation>(`/donations/${donation.id}`, { method: "PUT", body: values })
        : api<Donation>("/donations", { method: "POST", body: values }),
    onSuccess: async () => {
      toast.success(donation ? "Donation request updated" : "Donation request created");
      await queryClient.invalidateQueries({ queryKey: ["donations"] });
      if (donation) router.back();
      else router.push("/dashboard/my-donation-requests");
    },
    onError: (error) => toast.error(error.message),
  });

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => save.mutate(values))}
      className="border-base-300 bg-base-100 rounded-box grid gap-5 border p-6 sm:grid-cols-2 sm:p-8"
    >
      <Field label="Requester name" htmlFor="requesterName">
        <input id="requesterName" className="input w-full" value={requester.name} readOnly />
      </Field>
      <Field label="Requester email" htmlFor="requesterEmail">
        <input id="requesterEmail" className="input w-full" value={requester.email} readOnly />
      </Field>
      <Field
        label="Recipient name"
        htmlFor="recipientName"
        error={errors.recipientName?.message}
      >
        <input
          id="recipientName"
          className="input w-full"
          {...register("recipientName", { validate: filled("Enter the recipient's name") })}
        />
      </Field>
      <Field label="Blood group" htmlFor="bloodGroup" error={errors.bloodGroup?.message}>
        <select
          id="bloodGroup"
          className="select w-full"
          {...register("bloodGroup", { required: "Choose the blood group needed" })}
        >
          <option value="">Choose one</option>
          {BLOOD_GROUPS.map((group) => (
            <option key={group}>{group}</option>
          ))}
        </select>
      </Field>
      <Field label="Recipient district" htmlFor="district" error={errors.district?.message}>
        <select
          id="district"
          className="select w-full"
          {...register("district", {
            required: "Choose a district",
            onChange: () => setValue("upazila", ""),
          })}
        >
          <option value="">Choose one</option>
          {districts.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </Field>
      <Field label="Recipient upazila" htmlFor="upazila" error={errors.upazila?.message}>
        <select
          id="upazila"
          className="select w-full"
          disabled={!district}
          {...register("upazila", { required: "Choose an upazila" })}
        >
          <option value="">{district ? "Choose one" : "Choose a district first"}</option>
          {upazilasOf(district).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </Field>
      <Field label="Hospital name" htmlFor="hospital" error={errors.hospital?.message}>
        <input
          id="hospital"
          placeholder="Dhaka Medical College Hospital"
          className="input w-full"
          {...register("hospital", { validate: filled("Enter the hospital name") })}
        />
      </Field>
      <Field label="Full address" htmlFor="address" error={errors.address?.message}>
        <input
          id="address"
          placeholder="Zahir Raihan Rd, Dhaka"
          className="input w-full"
          {...register("address", { validate: filled("Enter the full address") })}
        />
      </Field>
      <Field label="Donation date" htmlFor="date" error={errors.date?.message}>
        <input
          id="date"
          type="date"
          min={todayInDhaka()}
          className="input w-full"
          {...register("date", {
            required: "Choose a date",
            validate: (value) =>
              value === donation?.date || value >= todayInDhaka() || "Choose today or a later date",
          })}
        />
      </Field>
      <Field label="Donation time" htmlFor="time" error={errors.time?.message}>
        <input
          id="time"
          type="time"
          className="input w-full"
          {...register("time", { required: "Choose a time" })}
        />
      </Field>
      <div className="sm:col-span-2">
        <Field label="Request message" htmlFor="message" error={errors.message?.message}>
          <textarea
            id="message"
            rows={4}
            maxLength={1000}
            placeholder="Why is blood needed? Mention the number of bags."
            className="textarea w-full"
            {...register("message", { validate: filled("Explain why blood is needed") })}
          />
        </Field>
      </div>
      <button className="btn btn-primary sm:col-span-2" disabled={save.isPending}>
        {save.isPending ? "Saving..." : donation ? "Update donation request" : "Request blood"}
      </button>
    </form>
  );
}
