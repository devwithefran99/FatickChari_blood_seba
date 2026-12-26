"use client";

import { Pencil } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import Avatar from "@/components/ui/Avatar";
import Field from "@/components/ui/Field";
import { authClient } from "@/lib/auth-client";
import { BLOOD_GROUPS, type BloodGroup } from "@/lib/constants";
import { uploadAvatar } from "@/lib/image";
import { districts, upazilasOf } from "@/lib/locations";

type Profile = {
  name: string;
  email: string;
  image?: string | null;
  bloodGroup: string;
  district: string;
  upazila: string;
};

type Values = Omit<Profile, "email" | "image"> & { avatar?: FileList };

export default function ProfileForm({ profile }: { profile: Profile }) {
  const { name, bloodGroup, district, upazila } = profile;
  const saved: Values = { name, bloodGroup, district, upazila };

  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ defaultValues: saved });
  const selectedDistrict = useWatch({ control, name: "district" });

  const onSubmit = async ({ avatar, ...values }: Values) => {
    try {
      const photo = avatar?.[0];
      const { error } = await authClient.updateUser({
        ...values,
        name: values.name.trim(),
        bloodGroup: values.bloodGroup as BloodGroup,
        ...(photo && { image: await uploadAvatar(photo) }),
      });
      if (error) throw new Error(error.message);
      toast.success("Profile saved");
      setEditing(false);
      reset({ ...values, name: values.name.trim() });
      router.refresh();
    } catch (error) {
      toast.error((error instanceof Error && error.message) || "Could not save the profile");
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="border-base-300 bg-base-100 rounded-box border p-6 sm:p-8"
    >
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Avatar name={profile.name} src={profile.image} size={88} />
        {editing ? (
          <div className="flex gap-3">
            <button
              type="button"
              className="btn"
              disabled={isSubmitting}
              onClick={() => {
                reset(saved);
                setEditing(false);
              }}
            >
              Cancel
            </button>
            <button key="save" type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save"}
            </button>
          </div>
        ) : (
          <button
            key="edit"
            type="button"
            className="btn btn-primary"
            onClick={() => setEditing(true)}
          >
            <Pencil size={18} /> Edit
          </button>
        )}
      </div>

      <fieldset disabled={!editing || isSubmitting} className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            className="input disabled:text-base-content w-full"
            {...register("name", {
              validate: (value) => value.trim().length > 1 || "Enter your full name",
            })}
          />
        </Field>
        <Field label="Email (cannot be changed)" htmlFor="email">
          <input
            id="email"
            className="input disabled:text-base-content w-full"
            value={profile.email}
            disabled
            readOnly
          />
        </Field>
        <Field label="District" htmlFor="district" error={errors.district?.message}>
          <select
            id="district"
            className="select disabled:text-base-content w-full"
            {...register("district", {
              required: "Choose your district",
              onChange: () => setValue("upazila", ""),
            })}
          >
            <option value="">Choose one</option>
            {districts.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <Field label="Upazila" htmlFor="upazila" error={errors.upazila?.message}>
          <select
            id="upazila"
            className="select disabled:text-base-content w-full"
            {...register("upazila", { required: "Choose your upazila" })}
          >
            <option value="">Choose one</option>
            {upazilasOf(selectedDistrict).map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <Field label="Blood group" htmlFor="bloodGroup">
          <select
            id="bloodGroup"
            className="select disabled:text-base-content w-full"
            {...register("bloodGroup")}
          >
            {BLOOD_GROUPS.map((group) => (
              <option key={group}>{group}</option>
            ))}
          </select>
        </Field>
        {editing && (
          <Field label="New photo (optional)" htmlFor="avatar" error={errors.avatar?.message}>
            <input
              id="avatar"
              type="file"
              accept="image/*"
              className="file-input w-full"
              {...register("avatar", {
                validate: (files) =>
                  !files?.length || files[0].type.startsWith("image/") || "Choose an image file",
              })}
            />
          </Field>
        )}
      </fieldset>
    </form>
  );
}
