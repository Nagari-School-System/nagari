"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const contactDetails = [
  {
    title: "Request a Demo",
    description:
      "See how Nagari can support your school's academic and administrative operations.",
  },
  {
    title: "Tell Us About Your School",
    description:
      "Share a few details about your school and the areas you would like to manage more effectively.",
  },
  {
    title: "Let's Discuss Your Needs",
    description:
      "We'll use the information you provide to understand what you need before the demonstration.",
  },
];

const phoneNumbers = [
  "08109198446",
  "07043880174",
  "08063732445",
];

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://nagari-api-prod.onrender.com";

// Backend field name -> form field id (used to show inline errors)
const serverFieldToInput: Record<string, string> = {
  full_name: "name",
  school_name: "school",
  email: "email",
  phone: "phone",
  role: "role",
  message: "message",
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const submitted = status === "success";
  const submitting = status === "submitting";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("submitting");
    setErrorMessage("");
    setFieldErrors({});

    try {
      const response = await fetch(`${API_URL}/api/demo-requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: data.get("name"),
          school_name: data.get("school"),
          email: data.get("email"),
          phone: data.get("phone"),
          role: data.get("role"),
          message: data.get("message"),
          website: data.get("website"),
        }),
      });

      if (response.ok) {
        form.reset();
        setStatus("success");
        return;
      }

      const body = await response.json().catch(() => null);

      if (response.status === 422 && body?.errors) {
        const mapped: Record<string, string> = {};
        for (const [field, message] of Object.entries(body.errors)) {
          mapped[serverFieldToInput[field] ?? field] = String(message);
        }
        setFieldErrors(mapped);
        setErrorMessage("Please check the highlighted fields and try again.");
      } else if (response.status === 429) {
        setErrorMessage(
          "You've sent several requests recently. Please try again later or call us directly."
        );
      } else {
        setErrorMessage(
          "Something went wrong on our side. Please try again, or call or email us directly."
        );
      }
      setStatus("error");
    } catch {
      setErrorMessage(
        "We couldn't reach the server. Check your connection and try again, or call us directly."
      );
      setStatus("error");
    }
  };

  const fieldError = (id: string) =>
    fieldErrors[id] ? (
      <p className="mt-1.5 text-xs text-red-600">{fieldErrors[id]}</p>
    ) : null;

  return (
    <main>
      <Navbar />

      <section className="bg-[#071F1A] px-6 pb-20 pt-32 lg:px-8 lg:pb-24 lg:pt-40">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
            Get Started
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Let&apos;s Talk About Your School
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Request a Nagari demonstration and discover how a more organised
            approach to school management could work for your school.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F7F6] py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              Contact Nagari
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#071F1A]">
              Let&apos;s start a conversation
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Whether you want to see the platform, discuss your school&apos;s
              needs, or simply learn more about Nagari, you can reach us
              directly.
            </p>

            <div className="mt-8 space-y-5">
              {contactDetails.map((item, index) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#071F1A] text-sm font-bold text-[#D4A72C]">
                    {index + 1}
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#071F1A]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#071F1A]">
                Contact Details
              </h3>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Phone
                  </p>

                  <div className="mt-2 space-y-2">
                    {phoneNumbers.map((number) => (
                      <a
                        key={number}
                        href={`tel:${number}`}
                        className="block text-sm font-medium text-[#071F1A] transition hover:text-[#D4A72C]"
                      >
                        {number}
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Email
                  </p>

                  <a
                    href="mailto:nagarischoolsystem@gmail.com"
                    className="mt-2 block break-all text-sm font-medium text-[#071F1A] transition hover:text-[#D4A72C]"
                  >
                    nagarischoolsystem@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl sm:p-8 lg:p-10">
            <div>
              <h2 className="text-2xl font-bold text-[#071F1A]">
                Request a demonstration
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Fill in your details and we&apos;ll have the information needed to
                start the conversation.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              onChange={() => {
                if (status === "success") setStatus("idle");
              }}
              className="mt-8 space-y-6"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-[#071F1A]"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-[#071F1A] outline-none transition placeholder:text-gray-400 focus:border-[#D4A72C] focus:ring-2 focus:ring-[#D4A72C]/20"
                  />
                  {fieldError("name")}
                </div>

                <div>
                  <label
                    htmlFor="school"
                    className="mb-2 block text-sm font-medium text-[#071F1A]"
                  >
                    School Name
                  </label>

                  <input
                    id="school"
                    name="school"
                    type="text"
                    required
                    placeholder="Your school name"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-[#071F1A] outline-none transition placeholder:text-gray-400 focus:border-[#D4A72C] focus:ring-2 focus:ring-[#D4A72C]/20"
                  />
                  {fieldError("school")}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-[#071F1A]"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@school.com"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-[#071F1A] outline-none transition placeholder:text-gray-400 focus:border-[#D4A72C] focus:ring-2 focus:ring-[#D4A72C]/20"
                  />
                  {fieldError("email")}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium text-[#071F1A]"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="Your phone number"
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-[#071F1A] outline-none transition placeholder:text-gray-400 focus:border-[#D4A72C] focus:ring-2 focus:ring-[#D4A72C]/20"
                  />
                  {fieldError("phone")}
                </div>
              </div>

              <div>
                <label
                  htmlFor="role"
                  className="mb-2 block text-sm font-medium text-[#071F1A]"
                >
                  Your Role
                </label>

                <select
                  id="role"
                  name="role"
                  defaultValue=""
                  required
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-[#071F1A] outline-none transition focus:border-[#D4A72C] focus:ring-2 focus:ring-[#D4A72C]/20"
                >
                  <option value="" disabled>
                    Select your role
                  </option>
                  <option value="school-owner">School Owner</option>
                  <option value="administrator">School Administrator</option>
                  <option value="principal">
                    Principal / Head Teacher
                  </option>
                  <option value="other">Other</option>
                </select>
                  {fieldError("role")}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-[#071F1A]"
                >
                  How Can We Help?
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your school or what you would like to discuss..."
                  className="w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-[#071F1A] outline-none transition placeholder:text-gray-400 focus:border-[#D4A72C] focus:ring-2 focus:ring-[#D4A72C]/20"
                />
                  {fieldError("message")}
              </div>

              {/* Honeypot: hidden from real visitors, filled in by spam bots */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-[#D4A72C] px-6 py-3.5 font-semibold text-[#071F1A] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#E5BB4D] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {submitting
                  ? "Sending..."
                  : submitted
                    ? "Request Received"
                    : "Request a Demo"}
              </button>

              {status === "error" && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800"
                >
                  {errorMessage}
                </div>
              )}

              {submitted && (
                <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm leading-6 text-green-800">
                  Thank you. Your request has been received. Our team will
                  contact you using the details you provided.
                </div>
              )}

              <p className="text-center text-xs leading-5 text-gray-400">
                Your information will be used to respond to your demo request.
              </p>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
