import { createClient } from "next-sanity";

import * as fallback from "@/lib/content";

import { apiVersion, dataset, projectId } from "./env";

const client = createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" });

const query = `{
  "rooms": *[_type == "room" && defined(name) && defined(photo.asset)] | order(order asc, name asc) {
    name, "line": coalesce(line, ""), "alt": coalesce(alt, name), "image": photo.asset->url,
    "more": coalesce(more[defined(asset)]{ "image": asset->url, "alt": coalesce(alt, ^.name) }, [])
  },
  "projects": *[_type == "project" && defined(title) && count(photos[defined(asset)]) > 0] | order(order asc, _createdAt desc) {
    title, place, "photos": photos[defined(asset)]{ "image": asset->url, "alt": coalesce(alt, ^.title) }
  },
  "faqs": *[_type == "faq" && defined(question) && defined(answer)] | order(order asc, _createdAt asc) { question, answer },
  "about": *[_type == "about" && defined(title) && defined(text)] | order(_updatedAt desc) [0] {
    title, text, "image": photo.asset->url
  },
  "services": *[_type == "service" && defined(name) && defined(photo.asset)] | order(order asc, name asc) {
    name, "line": coalesce(line, ""), "image": photo.asset->url
  },
  "reviews": *[_type == "review" && consent == true && defined(name) && defined(text) && rating in [1, 2, 3, 4, 5]]
    | order(_createdAt desc) [0...12] { name, town, rating, text }
}`;

export type Photo = { image: string; alt: string };
export type Room = { name: string; line: string; alt: string; image: string; size?: string; more?: Photo[] };
export type Project = { title: string; place?: string; photos: Photo[] };
export type Faq = { question: string; answer: string };
export type About = { title: string; text: string; image?: string };
export type Service = { name: string; line: string; image: string };
type Content = {
  rooms: Room[];
  services: Service[];
  reviews: fallback.Review[];
  projects: Project[];
  faqs: Faq[];
  about: About | null;
};

/**
 * Published content from the admin panel, checked again every 60 seconds.
 * A list that is still empty there keeps the built-in one.
 */
export async function getContent(): Promise<Content> {
  let saved: Content = { rooms: [], services: [], reviews: [], projects: [], faqs: [], about: null };
  try {
    saved = await client.fetch<Content>(query, {}, { next: { revalidate: 60 } });
  } catch (error) {
    console.warn("Sanity content could not be loaded, showing built-in content.", error);
  }

  // The mosaic layout only fits exactly as many tiles as the built-in list has.
  const mosaic = saved.rooms.length === fallback.rooms.length;

  return {
    rooms: saved.rooms.length
      ? saved.rooms.map((room, n) => ({ ...room, size: mosaic ? fallback.rooms[n].size : "" }))
      : fallback.rooms,
    services: saved.services.length ? saved.services : fallback.services,
    reviews: saved.reviews,
    projects: saved.projects,
    faqs: [...fallback.faqs, ...saved.faqs],
    about: saved.about,
  };
}
