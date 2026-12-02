import Link from "next/link";

const events = [
  {
    id: "1",
    title: "Community Clean-up Drive",
    type: "Environment",
    location: "Dhaka, Bangladesh",
    date: "December 15, 2026",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&q=85",
  },
  {
    id: "2",
    title: "Winter Clothes Distribution",
    type: "Donation",
    location: "Mirpur, Dhaka",
    date: "December 18, 2026",
    image:
      "https://images.unsplash.com/photo-1489493512598-d08130f49bea?w=800&q=85",
  },
  {
    id: "3",
    title: "Free Education for Children",
    type: "Education",
    location: "Uttara, Dhaka",
    date: "December 20, 2026",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=85",
  },
  {
    id: "4",
    title: "Tree Plantation Campaign",
    type: "Environment",
    location: "Savar, Dhaka",
    date: "December 22, 2026",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=85",
  },
  {
    id: "5",
    title: "Blood Donation Campaign",
    type: "Healthcare",
    location: "Dhanmondi, Dhaka",
    date: "December 25, 2026",
    image:
      "https://images.unsplash.com/photo-1615461066841-6116e61058f4?w=800&q=85",
  },
  {
    id: "6",
    title: "Food Distribution Program",
    type: "Donation",
    location: "Old Dhaka, Bangladesh",
    date: "December 28, 2026",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=85",
  },
];

export default function UpcomingEvents() {
  return (
    <section className="bg-[#F7F5F0] px-5 py-20 dark:bg-[#101D32] sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-[#347C68]">
              Be a Part of Change
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#172B4D] dark:text-white sm:text-4xl">
              Upcoming Events
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-[#667085] dark:text-[#B8C4D6]">
              Explore upcoming opportunities and find your next way to make a
              difference.
            </p>
          </div>

          <Link
            href="/upcoming-events"
            className="text-sm font-bold text-[#B94B55] hover:underline"
          >
            View All Events →
          </Link>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <article
              key={event.id}
              className="overflow-hidden rounded-2xl border border-[#E6E1D8] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl dark:border-[#344966] dark:bg-[#203653]"
            >
              <img
                src={event.image}
                alt={event.title}
                className="h-52 w-full object-cover"
              />

              <div className="p-6">
                <span className="rounded-full bg-[#347C68]/10 px-3 py-1 text-xs font-bold text-[#347C68]">
                  {event.type}
                </span>

                <h3 className="mt-4 text-lg font-bold text-[#172B4D] dark:text-white">
                  {event.title}
                </h3>

                <div className="mt-4 space-y-2 text-sm text-[#667085] dark:text-[#B8C4D6]">
                  <p>📍 {event.location}</p>
                  <p>📅 {event.date}</p>
                </div>

                <Link
                  href={`/events/${event.id}`}
                  className="mt-6 inline-block text-sm font-bold text-[#B94B55] hover:underline"
                >
                  View Details →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
