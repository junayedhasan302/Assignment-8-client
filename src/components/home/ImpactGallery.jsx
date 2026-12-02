const galleryImages = [
  {
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&q=85",
    title: "Helping Hands",
    category: "Community Support",
  },
  {
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=85",
    title: "Sharing Happiness",
    category: "Food Distribution",
  },
  {
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=85",
    title: "Educating Children",
    category: "Education",
  },
  {
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=85",
    title: "Growing Together",
    category: "Environment",
  },
  {
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=85",
    title: "Cleaner Tomorrow",
    category: "Clean-up Drive",
  },
  {
    image:
      "https://images.unsplash.com/photo-1489493512598-d08130f49bea?w=800&q=85",
    title: "Standing Together",
    category: "Social Welfare",
  },
];

export default function ImpactGallery() {
  return (
    <section className="bg-white px-5 py-20 dark:bg-[#172B4D] sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#347C68]">
            Moments That Matter
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#172B4D] dark:text-white sm:text-4xl">
            Our Impact Gallery
          </h2>

          <p className="mt-4 leading-7 text-[#667085] dark:text-[#B8C4D6]">
            Every picture tells a story of kindness, teamwork, and positive
            change. Here are some moments that inspire us.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item, index) => (
            <div
              key={index}
              className="group relative h-64 overflow-hidden rounded-2xl sm:h-72"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#172B4D]/90 via-transparent to-transparent" />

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
      </div>
    </section>
  );
}
