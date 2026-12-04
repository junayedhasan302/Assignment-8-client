import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  HeartHandshake,
  ShieldCheck,
  Users,
} from "lucide-react";
import { heroContent } from "@/data/homeData";
import JoinCommunityButton from "@/components/home/JoinCommunityButton";
import HeroImageSlider from "@/components/home/HeroImageSlider";

const statIcons = {
  users: Users,
  calendar: CalendarCheck,
  heart: HeartHandshake,
  shield: ShieldCheck,
};

export default function Hero({ initialImageIndex = 0 }) {
  return (
    <section className="bg-[#F7F5F0] dark:bg-[#12161F]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 md:py-20 lg:px-10">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Hero Content */}
          <div>
            <span className="inline-block rounded-full bg-[#347C68]/10 px-4 py-2 text-sm font-semibold text-[#347C68] dark:text-[#6EC7AE]">
              {heroContent.badge}
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-[#172B4D] dark:text-[#F8FAFC] sm:text-5xl lg:text-6xl">
              {heroContent.title}
              <span className="block text-[#B94B55] dark:text-[#F28B94]">
                {heroContent.highlight}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#667085] dark:text-[#CBD5E1]">
              {heroContent.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/upcoming-events"
                className="inline-flex items-center gap-2 rounded-lg bg-[#B94B55] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#a63e48]"
              >
                Explore Events
                <ArrowRight size={16} />
              </Link>

              <JoinCommunityButton />
            </div>

            <p className="mt-6 text-sm font-medium text-[#667085] dark:text-[#CBD5E1]">
              {heroContent.tagline}
            </p>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-[#D6AD55]/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-[#E6E1D8] dark:border-[#2E3A4E]">
              <HeroImageSlider
                images={heroContent.images}
                initialIndex={initialImageIndex}
              />
            </div>

            <div className="absolute -bottom-5 left-3 rounded-2xl border border-[#E6E1D8] bg-white px-5 py-4 shadow-xl dark:border-[#2E3A4E] dark:bg-[#19202C] sm:-left-6">
              <p className="text-sm font-bold text-[#172B4D] dark:text-white">
                {heroContent.floatingCard.title}
              </p>
              <p className="mt-1 text-xs text-[#667085] dark:text-[#CBD5E1]">
                {heroContent.floatingCard.subtitle}
              </p>
            </div>
          </div>
        </div>

        <p className="mt-8 text-right text-[11px] text-[#667085] dark:text-[#94A3B8]">
          {heroContent.photoCredit}
        </p>

        {/* Static Community Impact Stats */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-6 lg:grid-cols-4">
          {heroContent.stats.map((stat) => {
            const Icon = statIcons[stat.icon] || Users;
            return (
              <div
                key={stat.label}
                className="flex min-w-0 flex-col items-start gap-3 rounded-2xl border border-[#E6E1D8] bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-[#2E3A4E] dark:bg-[#19202C] sm:flex-row sm:items-center sm:gap-4 sm:p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#347C68]/10 text-[#347C68] dark:text-[#6EC7AE] sm:h-12 sm:w-12">
                  <Icon size={20} />
                </div>
                <div className="min-w-0 w-full">
                  <p className="text-xl font-extrabold text-[#172B4D] dark:text-white sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="break-words text-xs font-semibold leading-snug text-[#667085] dark:text-[#CBD5E1]">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
