"use client";

import { useState } from "react";
import Link from "next/link";
import { HeartHandshake, Sparkles, X } from "lucide-react";
import { useSession } from "@/lib/auth-client";

export default function JoinCommunityButton() {
  const { data: session } = useSession();
  const [showWelcome, setShowWelcome] = useState(false);

  if (!session?.user) {
    return (
      <Link
        href="/register"
        className="rounded-lg border border-[#172B4D] px-7 py-3.5 text-sm font-bold text-[#172B4D] transition hover:bg-[#172B4D] hover:text-white dark:border-[#E6C167] dark:text-[#E6C167] dark:hover:bg-[#E6C167] dark:hover:text-[#0F1A2B]"
      >
        Join Our Community
      </Link>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowWelcome(true)}
        className="rounded-lg border border-[#347C68] bg-[#347C68]/10 px-7 py-3.5 text-sm font-bold text-[#347C68] transition hover:bg-[#347C68] hover:text-white dark:border-[#6EC7AE] dark:bg-[#6EC7AE]/10 dark:text-[#6EC7AE] dark:hover:bg-[#6EC7AE] dark:hover:text-[#0F1A2B]"
      >
        Join Our Community
      </button>

      {showWelcome && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="community-welcome-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-[#E6E1D8] bg-white p-6 shadow-2xl dark:border-[#2E3A4E] dark:bg-[#19202C] sm:p-7">
            <button
              type="button"
              onClick={() => setShowWelcome(false)}
              aria-label="Close message"
              className="absolute right-4 top-4 rounded-full p-1.5 text-[#667085] transition hover:bg-[#F7F5F0] dark:text-[#CBD5E1] dark:hover:bg-[#222B3B]"
            >
              <X size={18} />
            </button>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#347C68]/15 text-[#347C68] dark:text-[#6EC7AE]">
              <HeartHandshake size={24} />
            </div>

            <h3
              id="community-welcome-title"
              className="mt-4 text-xl font-extrabold text-[#172B4D] dark:text-[#F8FAFC]"
            >
              You&apos;re Already Part of Pashe Daran!
            </h3>

            <p className="mt-3 text-sm leading-7 text-[#667085] dark:text-[#CBD5E1]">
              Thank you so much for being with us,{" "}
              <span className="font-semibold text-[#172B4D] dark:text-white">
                {session.user.name || "Friend"}
              </span>
              . Your presence strengthens our community — একসাথে, মানুষের পাশে।
              Ready to take the next step?
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/upcoming-events"
                onClick={() => setShowWelcome(false)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#B94B55] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#a63e48]"
              >
                <Sparkles size={15} />
                Explore Events
              </Link>

              <Link
                href="/create-event"
                onClick={() => setShowWelcome(false)}
                className="inline-flex flex-1 items-center justify-center rounded-lg border border-[#E6E1D8] px-4 py-2.5 text-sm font-bold text-[#172B4D] transition hover:bg-[#F7F5F0] dark:border-[#2E3A4E] dark:text-[#F8FAFC] dark:hover:bg-[#222B3B]"
              >
                Host an Event
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
