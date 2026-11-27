/**
 * Seed the Still Season Sanity dataset with journal content.
 *
 * Upserts a Still Season author, three categories and three posts, with a
 * distinct cover + hero image for each. Safe to re-run: documents use
 * deterministic IDs.
 *
 *   node --env-file=.env.local scripts/seed-sanity.mjs
 *
 * Requires NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_TOKEN in .env.local.
 * Without them the website automatically uses the static posts in
 * lib/content.ts, so the site still works before Sanity is configured.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_TOKEN;

if (!projectId || !token) {
  console.error("Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_TOKEN.");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19",
  token,
  useCdn: false,
});

const author = {
  _id: "author-still-season-team",
  _type: "author",
  name: "The Still Season team",
  role: "Hotel notes",
  bio: "Notes written from the property, between cups of tea.",
};

const categories = [
  { id: "category-notes-from-the-property", title: "Notes from the property" },
  { id: "category-field-guide", title: "Field guide" },
  { id: "category-philosophy", title: "Philosophy" },
];

const posts = [
  {
    docId: "post-the-art-of-a-slow-morning",
    slug: "the-art-of-a-slow-morning",
    title: "The art of a slow morning",
    excerpt:
      "Before the day asks anything of you: tea, a chair on the balcony, and the hills doing what they have always done.",
    category: "Notes from the property",
    date: "2025-10-12",
    read: "4 min",
    quote: "The first hour of the day belongs to the mountains. Everything else arrives later.",
    cover: "/Still-Season/balcony.webp",
    coverAlt: "Two chairs on a private balcony facing the mountains",
    hero: "/Still-Season/lawn.webp",
    heroAlt: "A garden view at Still Season",
    focusKeyword: "Still Season Kashmir",
    secondaryKeywords: ["slow morning in the hills", "hotel balcony Kashmir"],
    body: [
      "There is a moment, a little before six, when the valley is still holding its breath. The pines are dark against a sky that has not decided on a colour yet, and the mountains are the loudest thing in sight.",
      "Guests who arrive from the city tend to wake early on the first morning, still running on the speed of their week. They step out onto the balcony with a cup of tea and listen. By the third morning, they are sleeping in — and that, we think, is the point.",
      "We do not schedule anything at this hour. There is hot water for tea, a chair facing the view, and a road that follows the pines for as long as you want to walk it.",
      "If you come, set an alarm for one morning. Just one. Stand outside before the valley gets busy with itself. The mountains will already be there, doing exactly what they have always done.",
    ],
  },
  {
    docId: "post-six-ways-to-stay",
    slug: "six-ways-to-stay",
    title: "Six ways to stay",
    excerpt:
      "From a Superior Room to the Presidential Room with a jacuzzi — a short guide to finding the right room at Still Season.",
    category: "Field guide",
    date: "2025-09-28",
    read: "5 min",
    quote: "The best room is the one that fits the way you actually travel.",
    cover: "/Still-Season/suite-king-2.webp",
    coverAlt: "A warm, timber-lined bedroom at Still Season",
    hero: "/Still-Season/exterior.webp",
    heroAlt: "The exterior of Still Season in the autumn light",
    focusKeyword: "Still Season rooms",
    secondaryKeywords: ["hotel rooms Kashmir", "Presidential Room jacuzzi"],
    body: [
      "Twenty-five rooms, six categories. It sounds like a lot of choice until you look at it a different way: each room exists for a particular kind of stay.",
      "Travelling light? A Superior Room gives you everything you need without anything you don't. Want the view from your own chair? The eleven Premium Rooms with Balcony are the ones people ask for by name.",
      "For more space, the Executive Suites add a sitting area — and two of them add a balcony as well. Families have a room of their own, and the Presidential Room, with its jacuzzi, is there for the stays that call for something special.",
      "Tell us how you like to travel when you enquire. We will point you to the right room rather than the most expensive one.",
    ],
  },
  {
    docId: "post-why-twenty-five-rooms-is-the-point",
    slug: "why-twenty-five-rooms-is-the-point",
    title: "Why twenty-five rooms is the point",
    excerpt:
      "A small property is not a limitation. It is the whole idea — on scale, attention and knowing a guest's name.",
    category: "Philosophy",
    date: "2025-09-09",
    read: "5 min",
    quote:
      "Twenty-five is not a number we settled on. It is the number the property could hold without becoming something else.",
    cover: "/Still-Season/facade.webp",
    coverAlt: "The facade of Still Season after fresh snow",
    hero: "/Still-Season/lounge.webp",
    heroAlt: "The lounge at Still Season with deep sofas",
    focusKeyword: "boutique hotel Kashmir",
    secondaryKeywords: ["small hotel Kashmir", "Still Season"],
    body: [
      "A larger hotel can be many things to many people. It can have three restaurants, a spa, a business centre, a lobby that smells the same in every city. There is nothing wrong with that. It is simply not what this property was built to do.",
      "Twenty-five rooms means that on a full night, there are at most a few dozen people on the property. It means the kitchen knows how you take your eggs. It means the person at reception remembers which room asked for an extra blanket.",
      "Small has its own kind of luxury. It is not the luxury of marble or chandeliers. It is the luxury of being recognised, of not repeating yourself, of a place that can adjust to the guest rather than asking the guest to adjust to the system.",
      "Guests sometimes ask whether we plan to expand. The honest answer is that expansion would change the thing they are asking about. Twenty-five rooms is the whole idea.",
    ],
  },
];

function block(text, style = "normal") {
  return {
    _type: "block",
    _key: `b-${Math.random().toString(36).slice(2, 10)}`,
    style,
    markDefs: [],
    children: [
      {
        _type: "span",
        _key: `s-${Math.random().toString(36).slice(2, 10)}`,
        text,
        marks: [],
      },
    ],
  };
}

function portableBody(post) {
  const body = [];
  post.body.forEach((paragraph, index) => {
    body.push(block(paragraph));
    if (index === 1 && post.quote) body.push(block(post.quote, "blockquote"));
  });
  return body;
}

async function uploadImage(relativePath, filename, alt) {
  const file = await readFile(path.join(process.cwd(), "public", relativePath));
  const asset = await client.assets.upload("image", file, {
    filename,
    contentType: "image/webp",
  });
  return {
    _type: "image",
    asset: { _type: "reference", _ref: asset._id },
    alt,
  };
}

async function main() {
  console.log("Upserting author and categories…");
  await client.createOrReplace(author);
  await Promise.all(
    categories.map((category) =>
      client.createOrReplace({
        _id: category.id,
        _type: "category",
        title: category.title,
        slug: {
          _type: "slug",
          current: category.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, ""),
        },
      }),
    ),
  );

  const covers = {};
  const heroes = {};

  for (const post of posts) {
    console.log(`Uploading images for ${post.slug}…`);
    covers[post.slug] = await uploadImage(post.cover, `${post.slug}-cover.webp`, post.coverAlt);
    heroes[post.slug] = await uploadImage(post.hero, `${post.slug}-hero.webp`, post.heroAlt);
  }

  const related = posts.map((post) => post.docId);

  for (const post of posts) {
    const category = categories.find((item) => item.title === post.category);
    if (!category) throw new Error(`Unknown category: ${post.category}`);

    await client.createOrReplace({
      _id: post.docId,
      _type: "post",
      title: post.title,
      slug: { _type: "slug", current: post.slug },
      excerpt: post.excerpt,
      author: { _type: "reference", _ref: author._id },
      category: { _type: "reference", _ref: category.id },
      mainImage: covers[post.slug],
      heroImage: heroes[post.slug],
      publishedAt: new Date(post.date).toISOString(),
      readTime: post.read,
      featured: post.slug === "the-art-of-a-slow-morning",
      body: portableBody(post),
      seo: {
        metaTitle: post.title,
        metaDescription: post.excerpt,
        focusKeyword: post.focusKeyword,
        secondaryKeywords: post.secondaryKeywords,
        noIndex: false,
        ogImage: covers[post.slug],
      },
      articleType: post.slug === "six-ways-to-stay" ? "TravelGuide" : "Article",
      relatedPosts: related
        .filter((id) => id !== post.docId)
        .map((id, index) => ({ _type: "reference", _ref: id, _key: `related-${index}` })),
    });
    console.log(`Updated post: ${post.slug}`);
  }

  const counts = await client.fetch(
    `{"posts": count(*[_type=="post"]), "slugs": *[_type=="post"].slug.current}`,
  );
  console.log("Done:", JSON.stringify(counts, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
