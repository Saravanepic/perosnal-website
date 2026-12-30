import ArticleMotion from "@/components/story/ArticleMotion";
import { formatDate, getPost, getPosts, postMedia, renderPost } from "@/utility/story";
import { Figtree, Fraunces } from "next/font/google";
import Link from "next/link";
import { Fragment } from "react";
import "./story.css";

const display = Fraunces({ subsets: ["latin"], weight: ["600", "900"], style: ["normal", "italic"], variable: "--bl-display", display: "swap" });
const text = Figtree({ subsets: ["latin"], weight: ["400", "700"], variable: "--bl-text", display: "swap" });

const BASE_URL = "https://saravan.dev";
const MONTHS = "JFMAMJJASOND";

export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const post = getPost((await params).slug);
  const url = `/${post.slug}`;
  const image = { url: post.image, width: 1200, height: 630, alt: post.title };
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author, url: BASE_URL }],
    // lets Google show the large photo, not a thumbnail
    robots: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1, "max-snippet": -1 },
    alternates: { canonical: url },
    openGraph: { title: post.title, description: post.description, url, siteName: "Saravan.dev", type: "article", publishedTime: post.date, authors: [post.author], tags: post.tags, locale: "en_US", images: [image] },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [post.image] },
  };
}

export default async function Page({ params }) {
  const post = getPost((await params).slug);
  // One section per H2, so each chapter can be styled and animated on its own
  // The closing name is shown as the real signature
  const chapters = renderPost(post)
    .replace(/<p>Saravan<\/p>\s*$/, '<p class="sig" role="img" aria-label="Saravan"><i></i></p>')
    .split(/(?=<h2 )/);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    image: postMedia(post).images.map((src) => BASE_URL + src),
    keywords: post.tags?.join(", "),
    inLanguage: "en",
    publisher: { "@id": `${BASE_URL}/#person` },
    mainEntityOfPage: `${BASE_URL}/${post.slug}`,
    author: { "@type": "Person", "@id": `${BASE_URL}/#person`, name: post.author, url: BASE_URL },
  };
  return (
    <div className={`bl ${display.variable} ${text.variable}`}>
      <header className="bl-head">
        <Link href="/" className="logo">
          <img src="/img/logo/saravan_logo.png" alt="Saravan logo" />
        </Link>
        <Link href="/shopify-developer-india" className="work-link">Shopify work</Link>
        <a className="talk-link" href="https://www.linkedin.com/in/saravana-krishna/" target="_blank" rel="noopener noreferrer">Let&apos;s talk</a>
        {/* The year, filling up as you read */}
        <div className="bl-year" aria-hidden="true">
          <i />
          {[...MONTHS].map((m, i) => <span key={i}>{m}</span>)}
        </div>
      </header>

      <main>
        <div className="bl-hero">
          <div className="bl-intro">
            <p className="by">{post.author}, {formatDate(post.date)}. <span style={{ whiteSpace: "nowrap" }}>{post.minutes} minute read.</span></p>
            <h1>
              {post.title.split(" ").map((word, i) => (
                <Fragment key={i}>
                  <span className="w" style={{ animationDelay: `${i * 0.09}s` }}>
                    {word}
                    {/* a pen circle drawn around the year */}
                    {/^\d{4}$/.test(word) && (
                      <svg className="scribble" viewBox="0 0 200 90" preserveAspectRatio="none" aria-hidden="true">
                        <path pathLength="1" d="M168 17C120 -3 32 6 12 40c-16 31 40 46 98 43 56-3 86-23 80-45C183 14 130 8 72 15" />
                      </svg>
                    )}
                  </span>{" "}
                </Fragment>
              ))}
            </h1>
            <p className="lead">{post.description}</p>
          </div>
          {post.hero && (
            <figure className="bl-photo">
              <img src={post.hero} srcSet={post.heroSmall && `${post.heroSmall} 560w, ${post.hero} 869w`} sizes="(max-width: 760px) 100px, 480px" alt={post.heroAlt || ""} width="869" height="1086" fetchPriority="high" />
            </figure>
          )}
        </div>

        <article>
          {chapters.map((html, i) => {
            const id = html.match(/^<h2 id="([^"]+)"/)?.[1] || "intro";
            return <section key={id} className={`ch ch-${id}${i === chapters.length - 1 ? " last" : ""}`} dangerouslySetInnerHTML={{ __html: html }} />;
          })}
        </article>
      </main>

      {post.hook && (
        <aside className="bl-hook" aria-label={post.hook.title} hidden>
          <button type="button" aria-label="Close">×</button>
          <button type="button" className="bl-hook-title">{post.hook.title}</button>
          {post.hook.choices.map((c) => <a key={c.to} href={`#${c.to}`}>{c.label}</a>)}
        </aside>
      )}

      <footer className="bl-foot">
        {/* a small greeting for whoever read to the end */}
        <p className="wish">
          <b>Happy New Year!</b>
          <span>Thanks for reading till the end. I hope 2027 is kind to you and your work.</span>
        </p>
        <div className="links">
          <a href="mailto:saravan1996.krishna@gmail.com">saravan1996.krishna@gmail.com</a>
          <a href="tel:+919494962048">+91 9494962048</a>
          <a href="https://www.linkedin.com/in/saravana-krishna/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <Link href="/">Home</Link>
          <Link href="/agencies">For agencies</Link>
          <Link href="/portfolio">Portfolio</Link>
        </div>
        <small>© {new Date().getFullYear()} All Rights Reserved Saravan</small>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleMotion />
    </div>
  );
}
