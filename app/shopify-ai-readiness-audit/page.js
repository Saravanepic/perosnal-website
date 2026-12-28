import AiMotion from "@/components/story/AiMotion";
import { pageMeta } from "@/utility/seo";
import { DM_Sans, Syne } from "next/font/google";
import Link from "next/link";
import "./ai.css";

const display = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--ai-display", display: "swap" });
const text = DM_Sans({ subsets: ["latin"], weight: ["400", "700"], variable: "--ai-text", display: "swap" });

const PATH = "/shopify-ai-readiness-audit";
const CALENDLY_LINK = "https://calendly.com/saravan1996-krishna/15min";
const WA_LINK = "https://wa.me/919494962048?text=Hi%20Saravan%2C%20I%27d%20like%20an%20AI-ready%20audit%20of%20my%20Shopify%20store";

export const metadata = pageMeta({
  title: "AI-Ready Shopify Audit + Setup",
  description: "Get your Shopify store ready for AI shopping: product data, metafields, structured data, policies and crawler access, audited and set up.",
  path: PATH,
});

const menu = [
  { label: "The scan", href: "#scan" },
  { label: "What I check", href: "#checks" },
  { label: "Setup", href: "#setup" },
  { label: "FAQ", href: "#faq" },
  { label: "For agencies", href: "/agencies" },
];

// Illustrative product, shown as an example only
const fields = [
  ["title", "Linen overshirt, sand", true],
  ["category", "Apparel > Shirts", true],
  ["price", "set", true],
  ["material", "missing", false],
  ["fit and size", "only inside an image", false],
  ["barcode (GTIN)", "missing", false],
  ["returns", "not stated", false],
];

const checks = [
  ["Product titles and descriptions", "Plain, specific words for what the product is, who it is for and what it is made of."],
  ["Variants, identifiers and category", "Clear option names, barcodes where you have them and the right Shopify product category."],
  ["Metafields", "Size, material, ingredients and specs stored as data, not only inside images or tabs."],
  ["Policies and common questions", "Shipping, returns and FAQs written clearly, so an assistant can answer a buyer correctly."],
  ["Structured data", "Product, offer and breadcrumb markup that matches what the page shows."],
  ["AI channels and crawler access", "Your agentic storefront settings, robots.txt and Shopify's agents.md and llms.txt files."],
];

const steps = [
  ["Audit", "I go through your store and product data and list what is missing or unclear."],
  ["Fix list", "You get the findings in order of priority, with a fixed quote for the setup."],
  ["Setup", "Metafields, theme markup, content and settings put in place."],
  ["Check", "I test the same items again and show you what changed and what is left."],
];

const faq = [
  { title: "What does AI-ready mean for a Shopify store?", content: "Your product facts, policies and store details are complete and structured, so AI assistants and search engines can read them correctly." },
  { title: "Doesn't Shopify already do this?", content: "Shopify can share eligible stores' products with AI channels and serves default agents.md and llms.txt files. It can only pass on what your store contains, so thin or missing product data stays thin." },
  { title: "Will ChatGPT recommend my products after this?", content: "Nobody can promise that. The work makes your store easier to read and describe accurately; each AI service decides what it shows." },
  { title: "Do I need Shopify Plus?", content: "No. The audit works on any Shopify plan. Which AI channels you can sell in depends on Shopify's eligibility rules." },
  { title: "What do you need from me?", content: "Your store link for the audit, and staff or collaborator access for the setup." },
  { title: "What does it cost?", content: "A fixed quote based on your catalog size and what the audit finds. Send the store link and I reply within 24 hours." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://saravan.dev" },
      { "@type": "ListItem", position: 2, name: "AI-ready Shopify audit", item: `https://saravan.dev${PATH}` },
    ] },
    { "@type": "Service", "@id": `https://saravan.dev${PATH}#service`, name: "AI-ready Shopify audit and setup", url: `https://saravan.dev${PATH}`, provider: { "@id": "https://saravan.dev/#person" } },
    { "@type": "FAQPage", mainEntity: faq.map((q) => ({ "@type": "Question", name: q.title, acceptedAnswer: { "@type": "Answer", text: q.content } })) },
  ],
};

// The same product twice: how a shopper sees it, and what a machine can read
const Shopper = () => (
  <div className="ai-card ai-shopper">
    <small>What a shopper sees</small>
    <svg viewBox="0 0 240 200" aria-hidden="true">
      <rect width="240" height="200" fill="#dfe8da" />
      <path d="M85 45 62 60 40 105l24 12 10-20v75h92V97l10 20 24-12-22-45-23-15-18 16h-34z" fill="#c9a97c" stroke="#10231c" strokeWidth="3" strokeLinejoin="round" />
      <path d="M103 45l17 25 17-25M120 70v102" fill="none" stroke="#10231c" strokeWidth="3" />
    </svg>
    <b>Linen overshirt</b>
    <span className="ai-buy">Add to cart</span>
  </div>
);
const Machine = () => (
  <div className="ai-card ai-machine">
    <small>What an AI can read</small>
    <dl>
      {fields.map(([k, v, ok]) => (
        <div key={k} className={ok ? "ok" : "gap"}><dt>{k}</dt><dd>{v}</dd></div>
      ))}
    </dl>
  </div>
);

export default function Page() {
  return (
    <div className={`ai ${display.variable} ${text.variable}`}>
      <header className="ai-head">
        <Link href="/" className="logo"><img src="/img/logo/saravan_logo.png" alt="Saravan logo" /></Link>
        <nav aria-label="Page">{menu.map((m) => <a key={m.href} href={m.href}>{m.label}</a>)}</nav>
        <details>
          <summary>Menu</summary>
          <div>{menu.map((m) => <a key={m.href} href={m.href}>{m.label}</a>)}</div>
        </details>
        <a className="talk" href={WA_LINK} target="_blank" rel="noopener noreferrer">Let&apos;s talk</a>
      </header>

      <main>
        <section className="ai-hero">
          <div className="ai-intro">
            <h1>AI-ready Shopify audit + setup</h1>
            <p>Shoppers now ask AI assistants what to buy. I check what they can actually read on your store, then fix it.</p>
            <div className="ai-cta">
              <a className="btn" href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer">Book a call</a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer">WhatsApp me</a>
            </div>
          </div>
          <div className="ai-lens" aria-hidden="true">
            <Shopper />
            <div className="ai-over"><Machine /></div>
            <i className="ai-beam" />
          </div>
          <div className="ai-word" aria-hidden="true">Readable?</div>
        </section>

        <section className="ai-scan" id="scan">
          <div className="ai-stage">
            <div>
              <h2>Your product page looks finished. The data often isn&apos;t.</h2>
              <p>An assistant can&apos;t answer &ldquo;is it linen?&rdquo; or &ldquo;can I return it?&rdquo; if the answer only lives in a photo or nowhere at all.</p>
              <p className="ai-note">Example product, not a real store.</p>
            </div>
            <div className="ai-pair"><Shopper /><Machine /></div>
          </div>
        </section>

        <section className="ai-checks" id="checks">
          <h2>What I check</h2>
          <ul>
            {checks.map(([title, desc]) => (
              <li key={title}>
                <svg viewBox="0 0 40 40" aria-hidden="true"><rect x="2" y="2" width="36" height="36" rx="9" /><path d="M11 21l6 6 12-14" /></svg>
                <div><h3>{title}</h3><p>{desc}</p></div>
              </li>
            ))}
          </ul>
        </section>

        <section className="ai-setup" id="setup">
          <h2>From audit to setup</h2>
          <ol>
            {steps.map(([title, desc], i) => (
              <li key={title}><b>{i + 1}</b><h3>{title}</h3><p>{desc}</p></li>
            ))}
          </ol>
        </section>

        <section className="ai-line">
          <p>Senior Shopify partner for theme, CRO and Plus work — and the developer agencies call for overflow.</p>
          <div>
            <Link href="/shopify-developer-india">For brands</Link>
            <Link href="/agencies">For agencies</Link>
          </div>
        </section>

        <section className="ai-faq" id="faq">
          <h2>Questions</h2>
          {faq.map((q, i) => (
            <details key={q.title} open={i === 0}>
              <summary><h3>{q.title}</h3></summary>
              <p>{q.content}</p>
            </details>
          ))}
        </section>
      </main>

      <footer className="ai-foot">
        <h2>Send me your store link</h2>
        <p>I reply within 24 hours.</p>
        <div>
          <a href="mailto:saravan1996.krishna@gmail.com?subject=AI-ready Shopify audit">saravan1996.krishna@gmail.com</a>
          <a href="tel:+919494962048">+91 9494962048</a>
          <a href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer">Book a Slot</a>
          <a href="https://www.linkedin.com/in/saravana-krishna/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
        <div>
          <Link href="/">Home</Link>
          <Link href="/service">Service</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/about">About</Link>
        </div>
        <small>© {new Date().getFullYear()} All Rights Reserved Saravan</small>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AiMotion />
    </div>
  );
}
