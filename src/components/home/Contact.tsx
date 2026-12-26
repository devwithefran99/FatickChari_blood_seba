"use client";

import { Phone } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import Field from "@/components/ui/Field";
import { api } from "@/lib/api";
import { site } from "@/lib/site";

type Values = { name: string; email: string; message: string };

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>();

  const onSubmit = async (values: Values) => {
    try {
      await api("/messages", { method: "POST", body: values, auth: false });
      toast.success("Message sent. We will reply by email.");
      reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not send the message");
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto grid max-w-6xl scroll-mt-20 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2"
    >
      <div>
        <h2 className="text-4xl font-bold">Contact us</h2>
        <p className="mt-3 max-w-md text-lg leading-relaxed">
          Ask about a request, report a wrong profile, or offer to help as a volunteer.
        </p>
        {site.phone && (
          <a
            href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
            className="text-primary mt-6 inline-flex items-center gap-3 text-2xl font-semibold hover:underline"
          >
            <Phone /> {site.phone}
          </a>
        )}
      </div>
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="border-base-300 bg-base-100 rounded-box grid gap-5 border p-6 sm:p-8"
      >
        <Field label="Your name" htmlFor="contact-name" error={errors.name?.message}>
          <input
            id="contact-name"
            autoComplete="name"
            className="input w-full"
            {...register("name", { required: "Enter your name" })}
          />
        </Field>
        <Field label="Your email" htmlFor="contact-email" error={errors.email?.message}>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            className="input w-full"
            {...register("email", {
              required: "Enter your email",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
            })}
          />
        </Field>
        <Field label="Message" htmlFor="contact-message" error={errors.message?.message}>
          <textarea
            id="contact-message"
            rows={4}
            maxLength={1000}
            className="textarea w-full"
            {...register("message", { required: "Write a message" })}
          />
        </Field>
        <button className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send message"}
        </button>
      </form>
    </section>
  );
}
