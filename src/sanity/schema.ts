import { defineField, defineType } from "sanity";

const order = defineField({
  name: "order",
  title: "Position",
  type: "number",
  description: "Lower numbers show first.",
  initialValue: 10,
});

const photo = defineField({ name: "photo", type: "image", validation: (rule) => rule.required() });

const photos = (name: string, title: string, description: string) =>
  defineField({
    name,
    title,
    type: "array",
    description,
    of: [
      {
        type: "image",
        fields: [defineField({ name: "alt", title: "Photo description", type: "string" })],
      },
    ],
  });

const room = defineType({
  name: "room",
  title: "Room photo",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "line", title: "Short line", type: "string" }),
    photo,
    defineField({ name: "alt", title: "Photo description", type: "string", description: "Read aloud to people who cannot see the photo.", validation: (rule) => rule.required() }),
    photos("more", "More photos", "Optional. Visitors can look through these before sending a message."),
    order,
  ],
  preview: { select: { title: "name", subtitle: "line", media: "photo" } },
});

const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "line", title: "Short description", type: "string", validation: (rule) => rule.required() }),
    photo,
    order,
  ],
  preview: { select: { title: "name", subtitle: "line", media: "photo" } },
});

const review = defineType({
  name: "review",
  title: "Client review",
  type: "document",
  description: "Press Publish to show a review on the website. Everything here is public once published.",
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required().max(60) }),
    defineField({ name: "town", title: "Town or area", type: "string", validation: (rule) => rule.max(60) }),
    defineField({ name: "rating", type: "number", description: "1 to 5", validation: (rule) => rule.required().integer().min(1).max(5) }),
    defineField({ name: "text", title: "Review", type: "text", rows: 4, validation: (rule) => rule.required().max(600) }),
    defineField({
      name: "consent",
      title: "The client agreed to show this on the website",
      type: "boolean",
      initialValue: false,
      validation: (rule) => rule.custom((value) => value === true || "Publish only with the client's permission."),
    }),
  ],
  preview: { select: { title: "name", subtitle: "text" } },
});

const project = defineType({
  name: "project",
  title: "Our work (finished jobs)",
  type: "document",
  description: "Add only furniture you have made, with the client's permission. Leave out faces and addresses.",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required().max(60) }),
    defineField({ name: "place", title: "Town or area", type: "string", validation: (rule) => rule.max(60) }),
    photos("photos", "Photos", "The first photo is the cover."),
    order,
  ],
  preview: { select: { title: "title", subtitle: "place", media: "photos.0" } },
});

const faq = defineType({
  name: "faq",
  title: "Common question",
  type: "document",
  fields: [
    defineField({ name: "question", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "answer", type: "text", rows: 4, validation: (rule) => rule.required() }),
    order,
  ],
  preview: { select: { title: "question", subtitle: "answer" } },
});

const about = defineType({
  name: "about",
  title: "About us",
  type: "document",
  description: "Publish one of these to show an About section on the home page.",
  fields: [
    defineField({ name: "title", title: "Heading", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "text", type: "text", rows: 6, validation: (rule) => rule.required() }),
    defineField({ name: "photo", type: "image" }),
  ],
  preview: { select: { title: "title", subtitle: "text", media: "photo" } },
});

export const schemaTypes = [room, service, project, faq, about, review];
