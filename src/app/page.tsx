import { Enquiry } from "@/components/home/enquiry";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { Process } from "@/components/home/process";
import { Reviews } from "@/components/home/reviews";
import { Rooms } from "@/components/home/rooms";
import { Services } from "@/components/home/services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Rooms />
      <Services />
      <Process />
      <Reviews />
      <Enquiry />
    </>
  );
}
