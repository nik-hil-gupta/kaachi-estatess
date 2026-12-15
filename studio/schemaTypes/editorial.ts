import { defineArrayMember, defineField, defineType } from "sanity";

export const person = defineType({
  name: "person",
  title: "Author",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "role", type: "string" }),
    defineField({ name: "bio", type: "text", rows: 3 }),
  ],
});

export const category = defineType({
  name: "category",
  title: "Blog category",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 2 }),
  ],
});

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "featuredImage", type: "captionedImage" }),
    defineField({ name: "excerpt", type: "text", rows: 3, validation: (r) => r.required().max(260) }),
    defineField({ name: "category", type: "reference", to: [{ type: "category" }] }),
    defineField({ name: "author", type: "reference", to: [{ type: "person" }] }),
    defineField({ name: "publishedAt", type: "datetime", validation: (r) => r.required() }),
    defineField({ name: "updatedAt", type: "datetime" }),
    defineField({ name: "body", type: "blockContent" }),
    defineField({ name: "related", title: "Related articles", type: "array", of: [defineArrayMember({ type: "reference", to: [{ type: "post" }] })], validation: (r) => r.max(3) }),
    defineField({ name: "seoTitle", type: "string", description: "Under 60 characters, including \" | Kaachi Estates\".", validation: (r) => r.max(59) }),
    defineField({ name: "metaDescription", type: "text", rows: 2, description: "Under 160 characters.", validation: (r) => r.max(159) }),
    defineField({ name: "canonicalUrl", type: "url", description: "Only if this article was first published elsewhere" }),
  ],
  orderings: [{ title: "Published, newest", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "publishedAt", media: "featuredImage" } },
});

export const faqGroup = defineType({
  name: "faqGroup",
  title: "FAQ topic",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "orderRank", type: "number" }),
    defineField({
      name: "items",
      type: "array",
      of: [defineArrayMember({ type: "object", fields: [defineField({ name: "q", title: "Question", type: "string" }), defineField({ name: "a", title: "Answer", type: "text", rows: 4 }), defineField({ name: "tbc", title: "Answer awaiting confirmation", type: "boolean" })] })],
    }),
  ],
});
