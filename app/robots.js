// AI search/answer crawlers are allowed explicitly so a future blanket rule can't shut them out.
// Search bots (OAI-SearchBot, PerplexityBot, ...) decide whether you are cited in AI answers;
// training bots (GPTBot, ClaudeBot, Google-Extended, CCBot) decide whether you are in future models.
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "bingbot",
];

export default function robots() {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_BOTS, allow: "/" },
    ],
    sitemap: "https://saravan.dev/sitemap.xml",
    host: "https://saravan.dev",
  };
}
