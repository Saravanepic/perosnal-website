import { getPosts, postMedia } from "@/utility/story";

const BASE_URL = "https://saravan.dev";
const LAST_MODIFIED = new Date("2026-12-28");

// Only real pages; template demo routes (intro, *_single, ...) are noindexed and left out
const routes = [
  { path: "", priority: 1 },
  { path: "/shopify-developer-india", priority: 0.9 },
  { path: "/shopify-developer-bangalore", priority: 0.8 },
  { path: "/wordpress-developer-india", priority: 0.8 },
  { path: "/shopify-liquid-development", priority: 0.8 },
  { path: "/shopify-theme-development", priority: 0.8 },
  { path: "/white-label-wordpress-developer", priority: 0.8 },
  { path: "/agencies", priority: 0.9 },
  { path: "/service", priority: 0.9 },
  { path: "/shopify-plus-developer", priority: 0.9 },
  { path: "/shopify-ai-readiness-audit", priority: 0.9 },
  { path: "/shopify-cro-optimization", priority: 0.8 },
  { path: "/shopify-speed-optimization", priority: 0.8 },
  { path: "/shopify-migration", priority: 0.8 },
  { path: "/shopify-developer-cost", priority: 0.8 },
  { path: "/shopify-developer-california", priority: 0.8 },
  { path: "/shopify-developer-new-york", priority: 0.8 },
  { path: "/shopify-developer-florida", priority: 0.8 },
  { path: "/shopify-developer-texas", priority: 0.8 },
  { path: "/shopify-developer-delhi", priority: 0.8 },
  { path: "/shopify-developer-mumbai", priority: 0.8 },
  { path: "/shopify-developer-surat", priority: 0.8 },
  { path: "/shopify-developer-jaipur", priority: 0.8 },
  { path: "/shopify-developer-hyderabad", priority: 0.8 },
  { path: "/portfolio", priority: 0.8 },
  { path: "/website-builder-development", priority: 0.7 },
  { path: "/figma-to-html-development", priority: 0.7 },
  { path: "/custom-web-app-development", priority: 0.7 },
  { path: "/shopify-app-development", priority: 0.7 },
  { path: "/about", priority: 0.7 },
];

export default function sitemap() {
  const posts = getPosts().map((post) => {
    const { images, videos } = postMedia(post);
    return {
      url: `${BASE_URL}/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "yearly",
      priority: 0.6,
      images: images.map((src) => BASE_URL + src),
      videos: videos.map((v) => ({ title: v.title, description: v.title, thumbnail_loc: BASE_URL + v.poster, content_loc: BASE_URL + v.src })),
    };
  });
  return routes.map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: LAST_MODIFIED, // bump when page content really changes; new Date() tells crawlers everything changes every build
    changeFrequency: "monthly",
    priority,
  })).concat(posts);
}
