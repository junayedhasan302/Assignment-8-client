import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#E6E1D8] bg-[#F7F5F0] dark:border-[#344966] dark:bg-[#101D32]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-3 lg:px-10">
        {/* Brand */}
        <div>
          <Link href="/">
            <Image
              src="/images/logo-light.png"
              alt="Pashe Daran"
              width={180}
              height={60}
              className="h-auto w-[160px] object-contain"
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
              <Link href="/" className="hover:text-[#B94B55]">
                Home
              </Link>
            </li>
            <li>
              <Link href="/upcoming-events" className="hover:text-[#B94B55]">
                Upcoming Events
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-[#B94B55]">
                Login
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-[#172B4D] dark:text-white">
            Get Involved
          </h3>
          <p className="mt-4 text-sm leading-7 text-[#667085] dark:text-[#B8C4D6]">
            Small acts of kindness can make a big difference. Be a part of
            something meaningful.
          </p>
          <Link
            href="/upcoming-events"
            className="mt-4 inline-block text-sm font-bold text-[#B94B55] hover:underline"
          >
            Explore Events →
          </Link>
        </div>
      </div>

      <div className="border-t border-[#E6E1D8] px-5 py-5 text-center text-xs text-[#667085] dark:border-[#344966] dark:text-[#B8C4D6]">
        © 2026 Pashe Daran. All rights reserved.
      </div>
    </footer>
  );
}
