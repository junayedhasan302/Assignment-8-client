import { Handshake, Search, Sprout } from "lucide-react";

const features = [
  {
    number: "01",
    title: "Discover Events",
    description:
      "Find meaningful social development events and discover opportunities to help people around you.",
    icon: Search,
    color: "bg-[#496B9A]/10 text-[#496B9A] dark:text-[#8FB0DE]",
  },
  {
    number: "02",
    title: "Join Community",
    description:
      "Connect with like-minded people, join volunteer activities, and become part of a caring community.",
    icon: Handshake,
    color: "bg-[#347C68]/10 text-[#347C68] dark:text-[#6EC7AE]",
  },
  {
    number: "03",
    title: "Make an Impact",
    description:
      "Turn your time and effort into meaningful action and create positive change in society.",
    icon: Sprout,
    color: "bg-[#B94B55]/10 text-[#B94B55] dark:text-[#E58A92]",
  },
];

export default function Features() {
  return (
    <section className="bg-white px-5 py-20 dark:bg-[#172B4D] sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#347C68]">
            What We Offer
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-[#172B4D] dark:text-white sm:text-4xl">
            Make a Difference Together
          </h2>

          <p className="mt-4 leading-7 text-[#667085] dark:text-[#B8C4D6]">
            Every small contribution matters. We make it easier for you to
            discover opportunities and become a part of positive change.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="rounded-2xl border border-[#E6E1D8] bg-[#F7F5F0] p-8 transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-[#344966] dark:bg-[#203653]"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-xl ${feature.color}`}
                  >
                    <Icon size={26} />
                  </div>

                  <span className="text-sm font-bold text-[#98A2B3]">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#172B4D] dark:text-white">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#667085] dark:text-[#B8C4D6]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
