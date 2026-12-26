import { Enquiry } from "@/components/home/enquiry";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { Process } from "@/components/home/process";
import { Reviews } from "@/components/home/reviews";
import { Rooms } from "@/components/home/rooms";
import { Services } from "@/components/home/services";
import { getContent } from "@/sanity/content";

export default async function HomePage() {
  const { rooms, services, reviews } = await getContent();

  return (
    <>
      <Hero />
      <Marquee />
      <Rooms rooms={rooms} />
      <Services services={services} />
      <Process />
      <Reviews reviews={reviews} />
      <Enquiry />
    </>
  );
}
