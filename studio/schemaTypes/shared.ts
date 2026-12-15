import { defineField, defineType } from "sanity";

export const ICONS = ["construction", "transparency", "heritage", "key", "video", "family", "document", "loan", "signature", "chat", "globe", "clock", "mail", "phone", "mappin", "shield", "layers", "ruler", "thermo", "calendar", "handshake", "land", "check", "download", "search", "home", "quality", "seismic"];

export const iconField = defineField({ name: "icon", title: "Icon", type: "string", options: { list: ICONS } });

/** Image with required alt text and an honest provenance label (e.g. "Architectural visualisation"). */
export const captionedImage = defineType({
  name: "captionedImage",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({ name: "alt", title: "Alt text", type: "string", validation: (r) => r.required().min(8) }),
    defineField({ name: "label", title: "Caption chip / label", type: "string", description: "e.g. 'View 01 · Main facade'. Mark renders as visualisations and stock photos honestly." }),
    defineField({ name: "position", title: "Focal position (CSS object-position)", type: "string", description: "e.g. 'center 40%'" }),
  ],
});

export const blockContent = defineType({
  name: "blockContent",
  title: "Rich text",
  type: "array",
  of: [
    {
      type: "block",
      styles: [
        { title: "Normal", value: "normal" },
        { title: "Heading 2", value: "h2" },
        { title: "Heading 3", value: "h3" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet", value: "bullet" },
        { title: "Numbered", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Strong", value: "strong" },
          { title: "Emphasis", value: "em" },
        ],
        annotations: [{ name: "link", type: "object", title: "Link", fields: [{ name: "href", type: "url", title: "URL", validation: (r) => r.uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] }) }] }],
      },
    },
    { type: "image", options: { hotspot: true }, fields: [{ name: "alt", type: "string", title: "Alt text", validation: (r) => r.required() }] },
  ],
});
