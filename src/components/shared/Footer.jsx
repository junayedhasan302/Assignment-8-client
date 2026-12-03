import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import { developerLinks } from "@/data/homeData";

export default function Footer() {
  const portfolioHref = developerLinks.portfolio || developerLinks.github;

  return (
    <footer className="border-t border-[#E6E1D8] bg-[#F7F5F0] dark:border-[#2E3A4E] dark:bg-[#19202C]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-12 lg:px-10">
        {/* Brand */}
        <div className="md:col-span-4">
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
          <p className="mt-4 max-w-xs text-sm leading-7 text-[#667085] dark:text-[#CBD5E1]">
            একসাথে, মানুষের পাশে। A community-driven social development platform
            connecting volunteers with meaningful local initiatives.
          </p>
        </div>

        {/* Navigation */}
        <div className="md:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#172B4D] dark:text-[#F8FAFC]">
            Explore
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#667085] dark:text-[#CBD5E1]">
            <li>
              <Link
                href="/"
                className="transition hover:text-[#B94B55] dark:hover:text-[#F28B94]"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/upcoming-events"
                className="transition hover:text-[#B94B55] dark:hover:text-[#F28B94]"
              >
                Upcoming Events
              </Link>
            </li>
            <li>
              <Link
                href="/create-event"
                className="transition hover:text-[#B94B55] dark:hover:text-[#F28B94]"
              >
                Create Event
              </Link>
            </li>
            <li>
              <Link
                href="/joined-events"
                className="transition hover:text-[#B94B55] dark:hover:text-[#F28B94]"
              >
                Joined Events
              </Link>
            </li>
          </ul>
        </div>

        {/* Get Involved */}
        <div className="md:col-span-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#172B4D] dark:text-[#F8FAFC]">
            Get Involved
          </h3>
          <p className="mt-4 text-sm leading-7 text-[#667085] dark:text-[#CBD5E1]">
            Small acts of kindness create lasting change. Join a drive or host
            your own community event today.
          </p>
          <Link
            href="/upcoming-events"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#B94B55] hover:underline dark:text-[#F28B94]"
          >
            Browse Events
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Connect (Icon-only) */}
        <div className="md:col-span-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#172B4D] dark:text-[#F8FAFC]">
            Connect
          </h3>
          <p className="mt-4 text-sm leading-7 text-[#667085] dark:text-[#CBD5E1]">
            Follow our work and developer links.
          </p>
          <div className="mt-4 flex items-center gap-2.5">
            <a
              href={developerLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E1D8] bg-white text-[#172B4D] transition hover:-translate-y-0.5 hover:border-[#347C68] hover:text-[#347C68] dark:border-[#2E3A4E] dark:bg-[#222B3B] dark:text-[#F8FAFC] dark:hover:border-[#6EC7AE] dark:hover:text-[#6EC7AE]"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4 fill-current"
              >
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>

            <a
              href={portfolioHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio"
              title="Portfolio"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E1D8] bg-white text-[#172B4D] transition hover:-translate-y-0.5 hover:border-[#B94B55] hover:text-[#B94B55] dark:border-[#2E3A4E] dark:bg-[#222B3B] dark:text-[#F8FAFC] dark:hover:border-[#F28B94] dark:hover:text-[#F28B94]"
            >
              <Globe size={17} />
            </a>

            <a
              href={developerLinks.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              title="X"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E1D8] bg-white text-[#172B4D] transition hover:-translate-y-0.5 hover:border-[#172B4D] dark:border-[#2E3A4E] dark:bg-[#222B3B] dark:text-[#F8FAFC] dark:hover:border-[#E6C167] dark:hover:text-[#E6C167]"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="h-4 w-4 fill-current"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E6E1D8] px-5 py-5 text-center text-xs text-[#667085] dark:border-[#2E3A4E] dark:text-[#CBD5E1]">
        © 2026 Pashe Daran · একসাথে, মানুষের পাশে। All rights reserved.
      </div>
    </footer>
  );
}
