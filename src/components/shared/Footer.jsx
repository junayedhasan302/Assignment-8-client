import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#E6E1D8] bg-[#F7F5F0] dark:border-[#344966] dark:bg-[#101D32]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-3 lg:px-10">
        {/* Brand */}
        <div>
          <Link href="/" className="inline-block">
            <Image
              src="/images/logo-light.png"
              alt="Pashe Daran"
              width={180}
              height={60}
              className="h-auto w-[160px] object-contain dark:hidden"
            />
            <Image
              src="/images/logo-dark.png"
              alt="Pashe Daran"
              width={180}
              height={60}
              className="hidden h-auto w-[160px] object-contain dark:block"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-7 text-[#667085] dark:text-[#B8C4D6]">
            একসাথে, মানুষের পাশে। Join hands to create meaningful change in our
            communities.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-[#172B4D] dark:text-white">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#667085] dark:text-[#B8C4D6]">
            <li>
              <Link href="/" className="transition hover:text-[#B94B55]">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/upcoming-events"
                className="transition hover:text-[#B94B55]"
              >
                Upcoming Events
              </Link>
            </li>
            <li>
              <Link
                href="/create-event"
                className="transition hover:text-[#B94B55]"
              >
                Create Event
              </Link>
            </li>
            <li>
              <Link href="/login" className="transition hover:text-[#B94B55]">
                Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Get Involved */}
        <div>
          <h3 className="font-bold text-[#172B4D] dark:text-white">
            Get Involved
          </h3>
          <p className="mt-4 text-sm leading-7 text-[#667085] dark:text-[#B8C4D6]">
            Small acts of kindness can make a big difference. Be a part of
            something meaningful.
          </p>
          <div className="mt-4 flex items-center gap-4">
            <Link
              href="/upcoming-events"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B94B55] hover:underline"
            >
              Explore Events
              <ArrowRight size={15} />
            </Link>

            <span
              aria-label="X"
              title="Pashe Daran on X"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E6E1D8] text-[#172B4D] dark:border-[#344966] dark:text-[#F7F5F0]"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4 fill-current"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E6E1D8] px-5 py-5 text-center text-xs text-[#667085] dark:border-[#344966] dark:text-[#B8C4D6]">
        © 2026 Pashe Daran. All rights reserved.
      </div>
    </footer>
  );
}
