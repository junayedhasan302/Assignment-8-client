"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle, Mail } from "lucide-react";
import { API_URL } from "@/lib/api";
import { useToast } from "@/components/shared/ToastProvider";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter() {
  const toast = useToast();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [subscribedEmail, setSubscribedEmail] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setError("");

    const trimmed = email.trim();
    if (!trimmed) {
      setError("Please enter your email address.");
      return;
    }

    if (!EMAIL_REGEX.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Backend API te subscriber email save kora
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/newsletter/subscribe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not subscribe right now.");
      }

      setSubscribedEmail(trimmed);
      setEmail("");
      toast.success(data.message || "Subscribed successfully!");
    } catch (err) {
      const msg = err.message || "Failed to subscribe.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[#F7F5F0] px-5 py-20 dark:bg-[#12161F] sm:px-8">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[#2E3A4E]/20 bg-[#172B4D] px-6 py-14 text-center shadow-xl dark:border-[#2E3A4E] dark:bg-[#19202C] sm:px-12">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D6AD55]/15 text-[#D6AD55]">
          <Mail size={22} />
        </div>

        <span className="text-xs font-bold uppercase tracking-widest text-[#D6AD55]">
          Stay Connected
        </span>

        <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
          Be Part of Something Meaningful
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#CBD5E1] sm:text-base">
          Get updates about upcoming events, community activities, and new
          opportunities to make a positive impact.
        </p>

        {subscribedEmail ? (
          <div className="mx-auto mt-8 inline-flex items-center gap-2.5 rounded-xl border border-[#347C68]/40 bg-[#347C68]/20 px-5 py-3.5 text-sm font-semibold text-[#6EC7AE]">
            <CheckCircle2 size={18} className="shrink-0" />
            <span>
              Subscribed with <strong>{subscribedEmail}</strong>. Thank you for
              staying connected!
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubscribe}
            noValidate
            className="mx-auto mt-8 max-w-xl"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative min-w-0 flex-1">
                <Mail
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  aria-label="Email address"
                  placeholder="Enter your email address"
                  required
                  className="w-full rounded-xl border border-white/15 bg-white py-3.5 pl-11 pr-4 text-sm text-[#172B4D] outline-none transition placeholder:text-[#98A2B3] focus:border-[#D6AD55] focus:ring-2 focus:ring-[#D6AD55]/30 dark:border-[#2E3A4E] dark:bg-[#222B3B] dark:text-[#F8FAFC] dark:placeholder:text-[#94A3B8]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#B94B55] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#a63e48] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" />
                    Subscribing...
                  </>
                ) : (
                  <>
                    Subscribe
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>

            {error && (
              <p className="mt-3 text-xs font-medium text-[#F28B94]">{error}</p>
            )}
          </form>
        )}

        <p className="mt-6 text-xs text-[#94A3B8]">
          Together, we can make every action count. No spam — only community
          updates.
        </p>
      </div>
    </section>
  );
}
