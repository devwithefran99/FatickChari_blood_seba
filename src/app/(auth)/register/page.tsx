import type { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Join as a donor" };

export default function RegisterPage() {
  return (
    <>
      <h1 className="mb-10 text-5xl font-extrabold">Join as a donor</h1>
      <RegisterForm />
    </>
  );
}
