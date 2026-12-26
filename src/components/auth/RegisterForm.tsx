"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import Field from "@/components/ui/Field";
import { clearToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { BLOOD_GROUPS } from "@/lib/constants";
import { uploadAvatar } from "@/lib/image";
import { districts, upazilasOf } from "@/lib/locations";

type Values = {
  name: string;
  email: string;
  avatar: FileList;
  bloodGroup: string;
  district: string;
  upazila: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ defaultValues: { bloodGroup: "", district: "", upazila: "" } });
  const district = useWatch({ control, name: "district" });

  const onSubmit = async (values: Values) => {
    const { error } = await authClient.signUp.email({
      name: values.name.trim(),
      email: values.email,
      password: values.password,
      bloodGroup: values.bloodGroup as (typeof BLOOD_GROUPS)[number],
      district: values.district,
      upazila: values.upazila,
    });
    if (error) {
      toast.error(error.message ?? "Could not create the account. Please try again.");
      return;
    }
    clearToken();

    // The account exists at this point, so a failed photo must not look like a failed signup.
    try {
      const { error: updateError } = await authClient.updateUser({
        image: await uploadAvatar(values.avatar[0]),
      });
      if (updateError) throw new Error();
      toast.success("Welcome to Blood-Seba");
    } catch {
      toast.warning("Your account is ready, but the photo did not upload. Add it from your profile.");
    }
    router.replace("/dashboard");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field label="Full name" htmlFor="name" error={errors.name?.message}>
        <input
          id="name"
          autoComplete="name"
          className="input w-full"
          {...register("name", {
            validate: (value) => value.trim().length > 1 || "Enter your full name",
          })}
        />
      </Field>
      <Field label="Email" htmlFor="email" error={errors.email?.message}>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="input w-full"
          {...register("email", {
            required: "Enter your email",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
          })}
        />
      </Field>
      <Field label="Profile photo" htmlFor="avatar" error={errors.avatar?.message}>
        <input
          id="avatar"
          type="file"
          accept="image/*"
          className="file-input w-full"
          {...register("avatar", {
            validate: (files) => files?.[0]?.type.startsWith("image/") || "Choose a photo",
          })}
        />
      </Field>
      <Field label="Blood group" htmlFor="bloodGroup" error={errors.bloodGroup?.message}>
        <select
          id="bloodGroup"
          className="select w-full"
          {...register("bloodGroup", { required: "Choose your blood group" })}
        >
          <option value="">Choose one</option>
          {BLOOD_GROUPS.map((group) => (
            <option key={group}>{group}</option>
          ))}
        </select>
      </Field>
      <Field label="District" htmlFor="district" error={errors.district?.message}>
        <select
          id="district"
          className="select w-full"
          {...register("district", {
            required: "Choose your district",
            onChange: () => setValue("upazila", ""),
          })}
        >
          <option value="">Choose one</option>
          {districts.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </Field>
      <Field label="Upazila" htmlFor="upazila" error={errors.upazila?.message}>
        <select
          id="upazila"
          className="select w-full"
          disabled={!district}
          {...register("upazila", { required: "Choose your upazila" })}
        >
          <option value="">{district ? "Choose one" : "Choose a district first"}</option>
          {upazilasOf(district).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </Field>
      <Field label="Password" htmlFor="password" error={errors.password?.message}>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          className="input w-full"
          {...register("password", {
            required: "Enter a password",
            minLength: { value: 8, message: "Use at least 8 characters" },
          })}
        />
      </Field>
      <Field
        label="Confirm password"
        htmlFor="confirmPassword"
        error={errors.confirmPassword?.message}
      >
        <input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          className="input w-full"
          {...register("confirmPassword", {
            validate: (value) => value === getValues("password") || "The passwords do not match",
          })}
        />
      </Field>
      <button className="btn btn-primary btn-lg sm:col-span-2" disabled={isSubmitting}>
        {isSubmitting ? "Creating account..." : "Create account"}
      </button>
      <p className="sm:col-span-2">
        Already registered?{" "}
        <Link href="/login" className="link link-primary font-medium">
          Log in
        </Link>
      </p>
    </form>
  );
}
