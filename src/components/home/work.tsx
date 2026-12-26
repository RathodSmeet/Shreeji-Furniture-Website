import Image from "next/image";

import { PhotoViewer } from "@/components/photo-viewer";
import type { Project } from "@/sanity/content";

/** Finished jobs from the admin panel. Samples are marked, so they are not taken for real work. */
export function Work({ projects }: { projects: Project[] }) {
  if (!projects.length) return null;

  return (
    <section id="work" className="flex flex-col gap-9 bg-mint px-5 py-14 md:px-[clamp(20px,5vw,72px)] md:py-26">
      <div className="flex flex-col gap-3">
        <h2 className="text-[clamp(34px,4.4vw,60px)]">Our work</h2>
        {projects.some((project) => project.sample) && (
          <p>Cards marked “Design idea” are sample pictures, not jobs we have done.</p>
        )}
      </div>
      <ul className="grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={`${project.title}-${project.photos[0].image}`}>
            <PhotoViewer
              title={project.title}
              photos={project.photos}
              message={`Hello Shreeji Furniture, I saw "${project.title}" on your website and want ${project.sample ? "this design" : "something like it"}.`}
              className="group block h-full w-full cursor-pointer overflow-hidden rounded-3xl bg-white text-left"
            >
              <span className="relative block aspect-4/3 overflow-hidden">
                <Image
                  src={project.photos[0].image}
                  alt={project.photos[0].alt}
                  fill
                  sizes="(min-width: 990px) 33vw, 100vw"
                  className="object-cover transition-transform duration-600 group-hover:scale-107"
                />
              </span>
              <span className="block px-5 pt-4 font-display text-xl font-extrabold">{project.title}</span>
              <span className="block px-5 pb-4 text-muted">
                {[project.sample ? "Design idea" : project.place, project.photos.length > 1 ? `${project.photos.length} photos` : "View photo"].filter(Boolean).join(" · ")}
              </span>
            </PhotoViewer>
          </li>
        ))}
      </ul>
    </section>
  );
}
