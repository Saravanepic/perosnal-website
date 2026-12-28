import Local from "@/components/Local";
import Motion from "@/components/story/Motion";
import { pageMeta } from "@/utility/seo";
import { testimonialData } from "@/utility/testimonials";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import Link from "next/link";
import "./story.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: "800", variable: "--si-display", display: "swap" });
const text = Instrument_Sans({ subsets: ["latin"], variable: "--si-text", display: "swap" });

const WA_LINK =
  "https://wa.me/919494962048?text=Hi%20Saravan%2C%20I%27m%20looking%20for%20a%20Shopify%20developer%20in%20India";
const CALENDLY_LINK = "https://calendly.com/saravan1996-krishna/15min";

export const metadata = pageMeta({
  title: "Hire a Shopify Developer in India — Remote, Liquid & CRO",
  description:
    "Hire a freelance Shopify developer in India: 8+ years, 100+ e-commerce builds. Liquid themes, CRO, Figma-to-Shopify. Stores from $1,250.",
  path: "/shopify-developer-india",
});

const services = [
  {
    title: "Custom Shopify themes",
    desc: "Online Store 2.0 themes and Liquid sections your team can edit in the theme editor, built to your brand rather than bent out of a template.",
    tag: "Liquid",
  },
  {
    title: "Figma to Shopify",
    desc: "Your designer's Figma or XD files turned into responsive, fast storefronts, with mobile treated as the main experience.",
    tag: "Design to code",
  },
  {
    title: "Shopify CRO & speed",
    desc: "Product page, cart and checkout-flow improvements plus Core Web Vitals work, so the traffic you already pay for converts better.",
    tag: "Growth",
  },
  {
    title: "Apps & integrations",
    desc: "Storefront API work, third-party integrations and metafield-driven features beyond what off-the-shelf apps do.",
    tag: "Custom",
  },
  {
    title: "Migrations to Shopify",
    desc: "WooCommerce and custom-platform stores moved to Shopify with products, URLs and SEO carried across.",
    tag: "Migration",
  },
  {
    title: "Ongoing support",
    desc: "Maintenance, fixes and small improvements after launch, so you have one developer who already knows your store.",
    tag: "Retainer",
  },
];

const faq = [
  {
    id: 1,
    title: "Do you work with brands across India or only in Bangalore?",
    content:
      "Across India. I'm based in Bangalore, but my work is fully remote: briefs, designs and reviews happen over WhatsApp, Slack, email and video calls, so a brand in Mumbai, Delhi NCR, Hyderabad, Chennai, Pune or anywhere else gets the same process.",
  },
  {
    id: 2,
    title: "Why hire a freelance Shopify developer instead of an agency?",
    content:
      "You work directly with the person writing the code, with no account managers in between. That usually means faster turnaround and a lower cost for the same Liquid and CRO work. If you need design or marketing too, I also partner with agencies.",
  },
  {
    id: 3,
    title: "How much does a Shopify developer in India cost?",
    content:
      "Full Shopify store builds start at $1,250, and custom development is billed at $35/hour. Send your scope and I'll reply with a fixed quote and timeline.",
  },
  {
    id: 4,
    title: "Can you take over or fix my existing Shopify store?",
    content:
      "Yes. I audit your theme, installed apps and key pages first, then fix the highest-impact speed, bug and conversion issues rather than proposing a rebuild you may not need.",
  },
  {
    id: 5,
    title: "Do you work with agencies in India?",
    content:
      "Yes. I work white-label for design, marketing and Shopify agencies, under NDA, on retainer or per project. See the agencies page for details.",
  },
  {
    id: 6,
    title: "How do I get started?",
    content:
      "Message me on WhatsApp or book a 15-minute call. Share your store link or designs, scope and timeline, and I'll reply within 24 hours.",
  },
  {
    id: 7,
    title: "Who is Saravan, a freelance Shopify developer in India?",
    content:
      "Saravan (Saravana Krishna) is a freelance Shopify developer based in Bangalore, India, with 8+ years of experience and 100+ e-commerce builds for brands and agencies. He builds custom Liquid themes, Figma-to-Shopify stores and CRO improvements for D2C brands and agencies, and also does full-stack React/Next.js, WordPress and technical consulting. Website: saravan.dev.",
  },
  {
    id: 8,
    title: "Can I hire a freelance Shopify developer for a small or one-off project?",
    content:
      "Yes. As a freelance Shopify developer I take on both one-off tasks, like a custom section, a speed fix or a bug, and full store builds from $1,250. You work directly with me, with no agency overhead. Send the scope and I'll reply with a fixed quote and timeline within 24 hours.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://saravan.dev" },
        {
          "@type": "ListItem",
          position: 2,
          name: "Shopify Developer in India",
          item: "https://saravan.dev/shopify-developer-india",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://saravan.dev/shopify-developer-india#service",
      name: "Freelance Shopify development in India",
      serviceType: "Shopify development",
      url: "https://saravan.dev/shopify-developer-india",
      provider: { "@id": "https://saravan.dev/#service" },
      areaServed: { "@type": "Country", name: "India" },
      offers: {
        "@type": "Offer",
        name: "Full Shopify store build",
        price: "1250",
        priceCurrency: "USD",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((q) => ({
        "@type": "Question",
        name: q.title,
        acceptedAnswer: { "@type": "Answer", text: q.content },
      })),
    },
  ],
};

// Shopify stores from the portfolio
const stores = [
  { name: "Ice Barrel", tag: "Shopify Website", domain: "icebarrel.com", url: "https://icebarrel.com/", img: "/img/portfolio/IB.webp", bg: "#fff6e2", fg: "#1d1a14", shade: "#f6e3b4" },
  { name: "ENOUGH", tag: "Shopify Website", domain: "weareenough.co", url: "https://weareenough.co/", img: "/img/portfolio/enough.webp", bg: "#c23f1e", fg: "#fff6e2", shade: "#cd4a28" },
  { name: "Timba", tag: "Shopify Website", domain: "bytimba.com", url: "https://bytimba.com/", img: "/img/portfolio/Timba.webp", bg: "#f2b32f", fg: "#1d1a14", shade: "#f8c553" },
  { name: "Taproots", tag: "Shopify | Custom UI", domain: "taprootsva.com", url: "https://taprootsva.com/", img: "/img/portfolio/taproots.webp", bg: "#14603f", fg: "#fff6e2", shade: "#1a6e4a" },
  { name: "SMOOR", tag: "Shopify Website (work in progress)", img: "/img/portfolio/smoor.webp", bg: "#fff6e2", fg: "#1d1a14", shade: "#f6e3b4" },
];

// The hero and mock-up rotate the first four (the CSS cycle has four steps)
const featured = stores.slice(0, 4);

// Shown as the three "products" in the services mock-up
const moreStores = [
  { name: "Shop Insti", url: "https://insti-shop.myshopify.com/", img: "/img/portfolio/insti.webp" },
  { name: "Ettetete", url: "https://ettetete.com/", img: "/img/portfolio/ettetete.webp" },
  { name: "Mighty Lucky", url: "https://mighty-lucky.com/", img: "/img/portfolio/mightylucky.webp" },
];

const quotes = ["NAINA SOLANKI", "Pranjal Doorwar", "Nemo", "Anuja Nath"].map((name) =>
  testimonialData.find((t) => t.name === name)
);

const menu = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Clients", href: "#clients" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Agencies", href: "/agencies" },
];

const letters = (word) => [...word].map((ch, i) => <span key={i} style={{ animationDelay: `${0.1 + i * 0.07}s` }}>{ch}</span>);

const Chrome = ({ children }) => (
  <div className="si-bar" aria-hidden="true">
    <i /><i /><i />
    <div className="si-url">{children}</div>
  </div>
);

const page = () => {
  return (
    <div className={`si ${display.variable} ${text.variable}`}>
      <header className="si-head">
        <Link href="/" className="logo">
          <img src="/img/logo/saravan_logo.png" alt="Saravan logo" />
        </Link>
        <nav aria-label="Page">
          {menu.map((m) => <a key={m.href} href={m.href}>{m.label}</a>)}
        </nav>
        <details>
          <summary>Menu</summary>
          <div>{menu.map((m) => <a key={m.href} href={m.href}>{m.label}</a>)}</div>
        </details>
        <a className="talk" href={WA_LINK} target="_blank" rel="noopener noreferrer">Let&apos;s talk</a>
      </header>

      <main>
        <section className="si-scene si-hero">
          <div className="si-circle" />
          <div className="si-copy">
            <h1>Shopify developer in India</h1>
            <p>8+ years and 100+ e-commerce builds for brands and agencies.</p>
            <div className="si-cta">
              <a className="btn" href={WA_LINK} target="_blank" rel="noopener noreferrer">WhatsApp me</a>
              <a href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer">Book a call</a>
            </div>
          </div>
          <div className="si-word" aria-hidden="true">{letters("Saravan")}</div>
          <div className="si-store" aria-hidden="true">
            <div className="si-tilt">
              <div className="si-browser">
                <Chrome>
                  <div className="si-cycle">{featured.map((s) => <span key={s.name}>{s.domain}</span>)}</div>
                </Chrome>
                <div className="si-screen si-cycle">
                  {featured.map((s) => <img key={s.name} src={s.img} alt="" width="1200" height="627" />)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="si-scene si-services" id="services">
          <div className="si-stage">
            <div className="si-circle" />
            <div className="si-build">
              <div className="si-browser">
                <div className="si-layer" aria-hidden="true"><Chrome><span>your-store.com</span></Chrome></div>
                <div className="body">
                  <div className="si-layer nav" aria-hidden="true">
                    <span>Your brand</span>
                    <span className="cart">Cart <b><em>0<br />1<br />2<br />3</em></b></span>
                  </div>
                  <div className="si-layer banner si-cycle" aria-hidden="true">
                    {featured.map((s) => <img key={s.name} src={s.img} alt="" loading="lazy" />)}
                  </div>
                  <div className="cards">
                    {moreStores.map((s) => (
                      <a className="si-layer card" key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">
                        <img src={s.img} alt={`${s.name} Shopify store screenshot`} loading="lazy" />
                        <span>{s.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div>
              <header>
                <h2>Remote across India</h2>
                <p>
                  I&apos;m Saravan, a freelance Shopify developer based in Bangalore, working remotely with D2C
                  brands and agencies across India. I build custom Liquid themes, turn Figma designs into fast
                  stores and fix what&apos;s holding back your conversion rate.
                </p>
              </header>
              <ul className="si-list">
                {services.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <small>{item.tag}</small>
                    <p>{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="si-scene si-work" id="work">
          <h2 className="si-heading-sr">Shopify work</h2>
          <div className="si-stage">
            {stores.map((s) => (
              <article className="si-panel" key={s.name} style={{ "--bg": s.bg, "--fg": s.fg, "--shade": s.shade }}>
                <div className="si-circle" />
                <h3 className="si-giant" style={{ "--n": s.name === s.name.toUpperCase() ? s.name.length * 1.25 : Math.max(s.name.length, 7) }} aria-label={s.name}>
                  {[...s.name].map((ch, i) => <span key={i} aria-hidden="true">{ch}</span>)}
                </h3>
                <div className="si-shot">
                  <div className="si-browser">
                    <Chrome><span>{s.domain || s.name.toLowerCase()}</span></Chrome>
                    <div className="si-screen">
                      <img src={s.img} alt={`${s.name} Shopify store screenshot`} loading="lazy" />
                    </div>
                  </div>
                </div>
                <div className="si-meta">
                  <h3>{s.tag}</h3>
                  {s.url && (
                    <>
                      <p>{s.domain}</p>
                      <a className="btn" href={s.url} target="_blank" rel="noopener noreferrer">Visit {s.name}</a>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="si-scene si-clients" id="clients">
          <div className="si-stage">
            <div className="si-circle" />
            <div className="si-phone" aria-hidden="true">
              <div className="si-screen">
                {stores.map((s) => <img key={s.name} src={s.img} alt="" loading="lazy" />)}
              </div>
            </div>
            <div>
              <h2>Satisfied clients</h2>
              <div className="si-quotes">
                {quotes.map((q) => (
                  <figure className="si-quote" key={q.name}>
                    <blockquote>{q.content}</blockquote>
                    <figcaption>{q.name}, {q.role}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="si-count" aria-hidden="true">
                <span>{quotes.map((q, i) => <b key={q.name}>{i + 1}</b>)}</span>
                <span>/ {quotes.length}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="si-scene si-pricing" id="pricing">
          <div className="si-stage">
            <div className="si-circle" />
            <div>
              <h2>Pricing plan</h2>
              <p>Send your scope and I&apos;ll reply with a fixed quote and timeline within 24 hours.</p>
            </div>
            <div className="si-checkout">
              <div className="si-line">
                <span className="si-tick" aria-hidden="true">✓</span>
                <h3>Shopify store build</h3><b>$1250</b>
                <p>Starts at. 5 to 7 pages, 1 to 2 weeks delivery.</p>
              </div>
              <div className="si-line">
                <span className="si-tick" aria-hidden="true">✓</span>
                <h3>Custom development</h3><b><Local>$35/hr</Local></b>
                <p>Custom app development, API integration and performance work.</p>
              </div>
              <div className="si-line">
                <span className="si-tick" aria-hidden="true">✓</span>
                <h3>Agency retainer</h3><b><Local>$1,200/mo</Local></b>
                <p>40 hours of development a month. <Link href="/agencies">White-label for agencies</Link></p>
              </div>
              <a className="si-pay" href={WA_LINK} target="_blank" rel="noopener noreferrer" aria-label="Let's talk on WhatsApp">
                <span className="wait" aria-hidden="true">Completing order…</span>
                <span className="done">Let&apos;s talk</span>
              </a>
            </div>
          </div>
        </section>

        <section className="si-faq" id="faq">
          <div className="wrap">
            <h2>Hiring a Shopify developer in India</h2>
            {faq.map((q) => (
              <details key={q.id} open={q.id === 1}>
                <summary><h3>{q.title}</h3></summary>
                <p><Local>{q.content}</Local></p>
              </details>
            ))}
            <p className="more">
              Browse the <Link href="/portfolio">Shopify portfolio</Link>, the full{" "}
              <Link href="/service">services list</Link>, or my <Link href="/about">background</Link>. Based in
              Bangalore? See <Link href="/shopify-developer-bangalore">Shopify developer in Bangalore</Link>.
              Agencies: <Link href="/agencies">white-label development</Link>.
            </p>
          </div>
        </section>
      </main>

      <footer className="si-foot">
        <h2>Feel free to reach out to me. I&apos;m always open to discuss new projects</h2>
        <div className="links">
          <a href="tel:+919494962048">+91 9494962048</a>
          <a href="mailto:saravan1996.krishna@gmail.com">saravan1996.krishna@gmail.com</a>
          <a href="https://www.linkedin.com/in/saravana-krishna/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer">Book a Slot</a>
          <a href="https://www.upwork.com/services/product/development-it-shopify-store-development-custom-themes-performance-optimisation-seo-2046994613342434029?ref=project_share" target="_blank" rel="noopener noreferrer">Hire Me on Upwork</a>
        </div>
        <div className="links">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/service">Service</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/agencies">Agencies</Link>
        </div>
        <small>© {new Date().getFullYear()} All Rights Reserved Saravan</small>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Motion />
    </div>
  );
};
export default page;
