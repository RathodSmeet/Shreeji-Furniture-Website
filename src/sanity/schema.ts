import { defineField, defineType } from "sanity";

const order = defineField({
  name: "order",
  title: "Position",
  type: "number",
  description: "Lower numbers show first.",
  initialValue: 10,
});

const photo = defineField({ name: "photo", type: "image", validation: (rule) => rule.required() });

const room = defineType({
  name: "room",
  title: "Room photo",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "line", title: "Short line", type: "string" }),
    photo,
    defineField({ name: "alt", title: "Photo description", type: "string", description: "Read aloud to people who cannot see the photo.", validation: (rule) => rule.required() }),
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

export const schemaTypes = [room, service, review];
