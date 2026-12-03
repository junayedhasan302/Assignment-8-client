import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import UpcomingEvents from "@/components/home/UpcomingEvents";
import ImpactGallery from "@/components/home/ImpactGallery";
import Newsletter from "@/components/home/Newsletter";
import { getRandomHeroImageIndex } from "@/data/homeData";

// Prottek refresh e random hero image dekhanor jonno dynamic render
export const dynamic = "force-dynamic";

export default function Home() {
  const initialImageIndex = getRandomHeroImageIndex();

  return (
    <>
      <Hero initialImageIndex={initialImageIndex} />
      <Features />
      <UpcomingEvents />
      <ImpactGallery />
      <Newsletter />
    </>
  );
}
