"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import Field from "@/components/ui/Field";
import { clearToken } from "@/lib/api";
import { authClient } from "@/lib/auth-client";

type Values = { email: string; password: string };

export default function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>();

  const onSubmit = async (values: Values) => {
    const { error } = await authClient.signIn.email(values);
    if (error) {
      toast.error(error.message ?? "Could not log in. Please try again.");
      return;
    }
    clearToken();
    router.replace(next);
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5">
      <Field label="Email" htmlFor="email" error={errors.email?.message}>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="input w-full"
          {...register("email", { required: "Enter your email" })}
        />
      </Field>
      <Field label="Password" htmlFor="password" error={errors.password?.message}>
        <input
          id="password"
          type="password"
          autoComplete="current-password"
          className="input w-full"
          {...register("password", { required: "Enter your password" })}
        />
      </Field>
      <button className="btn btn-primary btn-lg" disabled={isSubmitting}>
        {isSubmitting ? "Logging in..." : "Log in"}
      </button>
      <p>
        New here?{" "}
        <Link href="/register" className="link link-primary font-medium">
          Join as a donor
        </Link>
      </p>
    </form>
  );
}
