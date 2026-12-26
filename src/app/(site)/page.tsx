import { Enquiry } from "@/components/home/enquiry";
import { Faq } from "@/components/home/faq";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { Process } from "@/components/home/process";
import { Reviews } from "@/components/home/reviews";
import { Rooms } from "@/components/home/rooms";
import { Services } from "@/components/home/services";
import { Work } from "@/components/home/work";
import { getContent } from "@/sanity/content";

export default async function HomePage() {
  const { rooms, services, reviews, projects, faqs } = await getContent();

  return (
    <>
      <Hero />
      <Marquee />
      <Rooms rooms={rooms} />
      <Work projects={projects} />
      <Services services={services} />
      <Process />
      <Enquiry />
      <Faq faqs={faqs} />
      <Reviews reviews={reviews} />
    </>
  );
}
