import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Techiking — hello@techiking.com",
  description:
    "Book a 15-minute technical discovery call or email hello@techiking.com for DevOps, Cloud, DevSecOps, VAPT, AI, and full-stack engineering.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-orange-400">
            {"// CONTACT TECHIKING"}
          </p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Let&apos;s map your goal to a delivery plan.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            Reach our senior engineering desk directly at{" "}
            <span className="font-mono text-white">hello@techiking.com</span>{" "}
            or submit your scope below.
          </p>
        </div>

        <ContactForm />
      </main>

      <Footer />
    </div>
  );
}
