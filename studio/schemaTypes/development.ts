import { defineArrayMember, defineField, defineType } from "sanity";
import { iconField } from "./shared";

/**
 * A residential development. Field names mirror the website's Development type
 * (src/lib/content/types.ts). Any field left empty falls back to the approved
 * local content for the same slug, so content can be migrated gradually.
 * VERIFY every fact (progress, approvals, areas, distances) before publishing.
 */
export const development = defineType({
  name: "development",
  title: "Development",
  type: "document",
  groups: [
    { name: "basics", title: "Basics", default: true },
    { name: "hero", title: "Hero & images" },
    { name: "homes", title: "Homes & plans" },
    { name: "details", title: "Specs & location" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "name", type: "string", group: "basics", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", group: "basics", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "shortName", type: "string", group: "basics" }),
    defineField({ name: "location", type: "string", group: "basics", description: "e.g. Babesa, Thimphu" }),
    defineField({ name: "locality", type: "string", group: "basics" }),
    defineField({ name: "city", type: "string", group: "basics" }),
    defineField({ name: "stage", type: "string", group: "basics", options: { list: ["planning", "upcoming", "construction", "nearing", "completed"] }, validation: (r) => r.required() }),
    defineField({ name: "buildingType", type: "string", group: "basics" }),
    defineField({ name: "progressPercent", type: "number", group: "basics", validation: (r) => r.min(0).max(100) }),
    defineField({ name: "progressLabel", type: "string", group: "basics", description: "e.g. ~70% built" }),
    defineField({ name: "handover", type: "string", group: "basics", description: "Expected handover, e.g. April 2027" }),
    defineField({ name: "approval", type: "string", group: "basics" }),
    defineField({ name: "price", type: "string", group: "basics", initialValue: "On request", description: "Do not publish prices until approved." }),
    defineField({ name: "homesSummary", type: "string", group: "basics" }),
    defineField({ name: "areaRange", type: "string", group: "basics" }),
    defineField({ name: "cardSummary", type: "text", rows: 3, group: "basics" }),
    defineField({ name: "orderRank", type: "number", group: "basics", description: "Lower numbers appear first" }),
    defineField({ name: "heroTitle", type: "string", group: "hero" }),
    defineField({ name: "heroText", type: "text", rows: 2, group: "hero" }),
    defineField({ name: "heroSlides", type: "array", group: "hero", of: [defineArrayMember({ type: "captionedImage" })] }),
    defineField({ name: "eveningImage", type: "captionedImage", group: "hero" }),
    defineField({ name: "cardImage", type: "captionedImage", group: "hero" }),
    defineField({ name: "overviewTitle", type: "string", group: "hero" }),
    defineField({ name: "overviewLead", type: "text", rows: 2, group: "hero" }),
    defineField({ name: "overviewBody", type: "text", rows: 6, group: "hero" }),
    defineField({ name: "overviewImage", type: "captionedImage", group: "hero" }),
    defineField({ name: "highlights", type: "array", group: "hero", of: [defineArrayMember({ type: "object", fields: [iconField, defineField({ name: "t", title: "Title", type: "string" }), defineField({ name: "d", title: "Description", type: "text", rows: 2 })] })] }),
    defineField({ name: "gallery", type: "array", group: "hero", of: [defineArrayMember({ type: "captionedImage" })] }),
    defineField({ name: "interiorsGallery", type: "array", group: "hero", of: [defineArrayMember({ type: "captionedImage" })] }),
    defineField({ name: "homesLead", type: "text", rows: 2, group: "homes" }),
    defineField({ name: "homeStats", type: "array", group: "homes", of: [defineArrayMember({ type: "object", fields: [defineField({ name: "k", title: "Label", type: "string" }), defineField({ name: "v", title: "Value", type: "string" })] })] }),
    defineField({
      name: "homeTypes",
      type: "array",
      group: "homes",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "tab", type: "string" }),
            defineField({ name: "kind", type: "string" }),
            defineField({ name: "name", type: "string" }),
            defineField({ name: "total", title: "Total area (sq ft)", type: "string" }),
            defineField({ name: "count", type: "string" }),
            defineField({ name: "layout", type: "string" }),
            defineField({ name: "desc", type: "text", rows: 2 }),
            defineField({ name: "rows", type: "array", of: [defineArrayMember({ type: "object", fields: [defineField({ name: "k", type: "string" }), defineField({ name: "v", type: "string" })] })] }),
            defineField({ name: "rooms", type: "array", of: [defineArrayMember({ type: "string" })] }),
            defineField({ name: "interiors", type: "array", of: [defineArrayMember({ type: "image", fields: [defineField({ name: "label", type: "string" })] })] }),
            defineField({ name: "plans", type: "array", of: [defineArrayMember({ type: "image", fields: [defineField({ name: "cap", title: "Caption", type: "string" }), defineField({ name: "area", type: "string" })] })] }),
          ],
        }),
      ],
    }),
    defineField({
      name: "floors",
      type: "array",
      group: "homes",
      of: [defineArrayMember({ type: "object", fields: [defineField({ name: "tab", type: "string" }), defineField({ name: "name", type: "string" }), defineField({ name: "plan", type: "image" }), defineField({ name: "units", type: "array", of: [defineArrayMember({ type: "object", fields: [defineField({ name: "n", title: "Unit", type: "string" }), defineField({ name: "t", title: "Type", type: "string" })] })] }), defineField({ name: "note", type: "string" })] })],
    }),
    defineField({ name: "cutaways", type: "array", group: "homes", of: [defineArrayMember({ type: "image", fields: [defineField({ name: "label", type: "string" })] })] }),
    defineField({ name: "principles", type: "array", group: "details", of: [defineArrayMember({ type: "object", fields: [iconField, defineField({ name: "t", title: "Text", type: "string" })] })] }),
    defineField({ name: "specs", title: "Specifications", type: "array", group: "details", of: [defineArrayMember({ type: "object", fields: [defineField({ name: "title", type: "string" }), defineField({ name: "body", type: "text", rows: 4 })] })] }),
    defineField({ name: "locationIntro", type: "text", rows: 2, group: "details" }),
    defineField({ name: "nearby", title: "Nearby facilities (approximate)", type: "array", group: "details", of: [defineArrayMember({ type: "object", fields: [iconField, defineField({ name: "name", type: "string" }), defineField({ name: "distance", type: "string" })] })] }),
    defineField({ name: "locationImage", type: "captionedImage", group: "details" }),
    defineField({ name: "mapEmbedUrl", type: "url", group: "details", description: "Google Maps embed URL, once the location is confirmed" }),
    defineField({ name: "faqs", type: "array", group: "details", of: [defineArrayMember({ type: "object", fields: [defineField({ name: "q", title: "Question", type: "string" }), defineField({ name: "a", title: "Answer", type: "text", rows: 3 })] })] }),
    defineField({ name: "seoTitle", type: "string", group: "seo", description: "Under 60 characters, including \" | Kaachi Estates\".", validation: (r) => r.max(59) }),
    defineField({ name: "seoDescription", type: "text", rows: 2, group: "seo", description: "Under 160 characters.", validation: (r) => r.max(159) }),
  ],
  preview: { select: { title: "name", subtitle: "location", media: "cardImage" } },
});
