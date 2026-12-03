import { heroContent, impactGalleryImages } from "@/data/homeData";

export default function ImpactGallery() {
  return (
    <section className="bg-white px-5 py-20 dark:bg-[#19202C] sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#347C68] dark:text-[#6EC7AE]">
            Moments That Matter
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#172B4D] dark:text-white sm:text-4xl">
            Our Impact Gallery
          </h2>

          <p className="mt-4 leading-7 text-[#667085] dark:text-[#CBD5E1]">
            Every picture tells a story of kindness, teamwork, and positive
            change. Here are some moments that inspire us.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {impactGalleryImages.map((item, index) => (
            <div
              key={index}
              className="group relative h-64 overflow-hidden rounded-2xl border border-[#E6E1D8] dark:border-[#2E3A4E] sm:h-72"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#12161F]/90 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D6AD55]">
                  {item.category}
                </span>

                <h3 className="mt-2 text-xl font-bold text-white">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-[#667085] dark:text-[#94A3B8]">
          {heroContent.photoCredit}
        </p>
      </div>
    </section>
  );
}
