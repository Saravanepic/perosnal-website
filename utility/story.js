import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Marked, marked } from "marked";

// Long-form pages live in content/stories/*.md, served at /<slug>
const DIR = path.join(process.cwd(), "content", "stories");
const exists = (src) => fs.existsSync(path.join(process.cwd(), "public", src));
const slugify = (text) => text.toLowerCase().replace(/&#39;|['’]/g, "-").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const attr = (value = "") => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function read(file) {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  // Count what is on show: not link URLs, HTML tags or closed drop-downs
  const words = marked.parse(content.replace(/<details>[\s\S]*?<\/details>/g, "")).replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return {
    ...data,
    slug: data.slug || file.replace(/\.md$/, ""),
    date: new Date(data.date).toISOString().slice(0, 10),
    minutes: Math.ceil(words / 200),
    content,
  };
}

export const getPosts = () =>
  fs.readdirSync(DIR).filter((f) => f.endsWith(".md")).map(read).sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug) => getPosts().find((post) => post.slug === slug);

export const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Markdown to HTML. Raw HTML in the file is kept, since these files are written by the site owner.
export function renderPost(post) {
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        // The page title is the only H1
        const level = Math.max(depth, 2);
        const id = slugify(text);
        const image = post.sectionImages?.[id];
        const figure = image && exists(image.src)
          ? `<figure><img src="${attr(image.src)}" alt="${attr(image.alt)}"${image.width ? ` width="${image.width}" height="${image.height}"` : ""} loading="lazy"></figure>`
          : "";
        return `<h${level} id="${id}">${this.parser.parseInline(tokens)}</h${level}>\n${figure}`;
      },
      // A picture on its own line becomes a figure; its "title" is the caption
      paragraph({ tokens }) {
        if (tokens.length === 1 && tokens[0].type === "image") {
          const { href, text, title } = tokens[0];
          return `<figure><img src="${attr(href)}" alt="${attr(text)}" width="1200" height="624" loading="lazy">${title ? `<figcaption>${attr(title)}</figcaption>` : ""}</figure>\n`;
        }
        return `<p>${this.parser.parseInline(tokens)}</p>\n`;
      },
    },
  });
  return marked.parse(post.content);
}

// Every photo and video on a post, for the sitemap and structured data
export function postMedia(post) {
  const html = renderPost(post);
  const get = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];
  const images = [post.image, post.hero, ...(html.match(/<img [^>]+>/g) || []).map((tag) => get(tag, "src"))].filter(Boolean);
  const videos = (html.match(/<video [^>]+>/g) || []).map((tag) => ({ src: get(tag, "src"), poster: get(tag, "poster"), title: get(tag, "aria-label") }));
  return { images, videos };
}
