import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-[#F7F5F0] dark:bg-[#101D32]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:px-10">
        {/* Hero Content */}
        <div>
          <span className="inline-block rounded-full bg-[#347C68]/10 px-4 py-2 text-sm font-semibold text-[#347C68]">
            Together for a Better Tomorrow
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[#172B4D] dark:text-[#F7F5F0] sm:text-5xl lg:text-6xl">
            Small Actions,
            <span className="block text-[#B94B55]">Big Differences.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-[#667085] dark:text-[#B8C4D6]">
            Every helping hand makes a difference. Discover meaningful community
            events, connect with people, and take action to build a better world
            together.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/upcoming-events"
              className="rounded-lg bg-[#B94B55] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#a63e48]"
            >
              Explore Events
            </Link>

            <Link
              href="/register"
              className="rounded-lg border border-[#172B4D] px-7 py-3.5 text-sm font-bold text-[#172B4D] transition hover:bg-[#172B4D] hover:text-white dark:border-[#D6AD55] dark:text-[#D6AD55] dark:hover:bg-[#D6AD55] dark:hover:text-[#172B4D]"
            >
              Join Our Community
            </Link>
          </div>

          <p className="mt-8 text-sm font-medium text-[#667085] dark:text-[#B8C4D6]">
            Be the reason someone smiles today.
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-[#D6AD55]/20 blur-2xl" />

          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1000&q=85"
              alt="Volunteers working together to help their community"
              className="h-[350px] w-full object-cover sm:h-[450px]"
            />
          </div>

          <div className="absolute -bottom-5 -left-3 rounded-2xl bg-white px-5 py-4 shadow-xl dark:bg-[#203653] sm:-left-6">
            <p className="text-sm font-bold text-[#172B4D] dark:text-white">
              Together, We Can
            </p>
            <p className="mt-1 text-xs text-[#667085] dark:text-[#B8C4D6]">
              Make a positive impact
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
