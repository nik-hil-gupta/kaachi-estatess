const image = `{ "src": asset->url, alt, label, "pos": position }`;

export const developmentFields = `
  "slug": slug.current, name, shortName, location, locality, city, stage, buildingType,
  progressPercent, progressLabel, handover, approval, price, homesSummary, areaRange, cardSummary,
  heroTitle, heroText, "heroSlides": heroSlides[]${image}, "eveningImage": eveningImage${image}, "cardImage": cardImage${image},
  "overview": { "title": overviewTitle, "lead": overviewLead, "body": overviewBody, "image": overviewImage${image} },
  highlights[]{ icon, t, d }, "gallery": gallery[]${image}, "interiorsGallery": interiorsGallery[]${image},
  homesLead, homeStats[]{ k, v },
  "homeTypes": homeTypes[]{ tab, kind, name, total, count, layout, desc, "rows": rows[]{ k, v }, rooms,
    "interiors": interiors[]{ "src": asset->url, label }, "plans": plans[]{ "src": asset->url, cap, area } },
  "floors": floors[]{ tab, name, "plan": plan.asset->url, "units": units[]{ n, t }, note },
  "cutaways": cutaways[]{ "src": asset->url, label }, principles[]{ icon, t }, specs[]{ title, body },
  locationIntro, nearby[]{ icon, name, distance }, "locationImage": locationImage${image}, mapEmbedUrl,
  faqs[]{ q, a }, "seo": { "title": seoTitle, "description": seoDescription }
`;

export const developmentsQuery = `*[_type == "development" && defined(slug.current)] | order(orderRank asc, _createdAt asc){ ${developmentFields} }`;

export const faqGroupsQuery = `*[_type == "faqGroup"] | order(orderRank asc){ "id": slug.current, title, "items": items[]{ q, a, tbc } }`;

const postCard = `"slug": slug.current, title, excerpt, "category": category->{ "slug": slug.current, title }, "image": featuredImage${image}`;

export const postsQuery = `*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc){
  ${postCard}, publishedAt, updatedAt, "author": author->{ name, role }
}`;

export const postQuery = `*[_type == "post" && slug.current == $slug && publishedAt <= now()][0]{
  ${postCard}, publishedAt, updatedAt, "author": author->{ name, role, bio },
  "body": body[]{ ..., _type == "image" => { "asset": { "url": asset->url }, alt } },
  "related": related[]->{ ${postCard} }, seoTitle, metaDescription, canonicalUrl
}`;

export const categoriesQuery = `*[_type == "category" && defined(slug.current)]{ "slug": slug.current, title, description, "count": count(*[_type == "post" && references(^._id) && publishedAt <= now()]) }`;
