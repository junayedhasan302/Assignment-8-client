export default function Newsletter() {
  return (
    <section className="bg-[#F7F5F0] px-5 py-20 dark:bg-[#101D32] sm:px-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-[#172B4D] px-6 py-14 text-center sm:px-12">
        <span className="text-sm font-bold uppercase tracking-widest text-[#D6AD55]">
          Stay Connected
        </span>

        <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
          Be Part of Something Meaningful
        </h2>

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-[#D8E0EA]">
          Get updates about upcoming events, community activities, and new
          opportunities to make a positive impact.
        </p>

        <div className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row">
          <input
            type="email"
            aria-label="Email address for newsletter preview"
            placeholder="Enter your email address"
            className="min-w-0 flex-1 rounded-lg border border-white/20 bg-white px-5 py-3.5 text-sm text-[#172B4D] outline-none placeholder:text-[#98A2B3] focus:border-[#D6AD55]"
          />

          <button
            type="button"
            disabled
            title="Newsletter subscription is not active yet"
            className="cursor-not-allowed rounded-lg bg-[#B94B55] px-7 py-3.5 text-sm font-bold text-white opacity-90"
          >
            Subscribe
          </button>
        </div>

        <p className="mt-5 text-xs text-[#B8C4D6]">
          Together, we can make every action count. (Visual preview — newsletter
          delivery is not active yet.)
        </p>
      </div>
    </section>
  );
}
