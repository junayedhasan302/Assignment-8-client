import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import UpcomingEvents from "@/components/home/UpcomingEvents";
import ImpactGallery from "@/components/home/ImpactGallery";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <UpcomingEvents />
      <ImpactGallery />
      <Newsletter />
    </>
  );
}
