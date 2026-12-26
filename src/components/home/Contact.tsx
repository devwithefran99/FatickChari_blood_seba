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
    <section id="contact" className="bg-base-200 scroll-mt-18">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-2 lg:py-24">
      <div>
        <h2 className="text-4xl font-bold sm:text-5xl">Contact us</h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed">
          Ask about a request, report a wrong profile, or offer to help as a volunteer.
        </p>
        {site.phone && (
          <a
            href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
            className="font-display text-primary mt-10 inline-flex items-center gap-4 text-4xl font-bold hover:underline"
          >
            <Phone size={30} /> {site.phone}
          </a>
        )}
      </div>
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="bg-base-100 rounded-box grid gap-5 p-6 sm:p-10"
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
        <button className="btn btn-primary btn-lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send message"}
        </button>
      </form>
      </div>
    </section>
  );
}
