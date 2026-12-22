import NikolasLayout from "@/layouts/NikolasLayout";
import { pageMeta } from "@/utility/seo";
import "./case-study.css";

// TODO: paste the live app URL here. While empty, the "View the app" button is hidden.
const APP_URL = "";
const CONTACT_LINK = "https://calendly.com/saravan1996-krishna/15min";
const WA_LINK =
  "https://wa.me/919494962048?text=Hi%20Saravan%2C%20I%27d%20like%20a%20custom%20Shopify%20app";

export const metadata = pageMeta({
  title: "Shopify App Development: Custom Apps for Founders",
  description:
    "A custom Shopify app that imports supplier products, keeps price and stock in sync, and sends paid orders to the supplier. Built solo, from design to App Store prep. Open to custom Shopify app development projects.",
  path: "/shopify-app-development",
});

const problem = [
  "Products are copied across by hand, one at a time.",
  "Prices live in spreadsheets, so they drift and go wrong.",
  "Orders are re-typed to the supplier, which means overselling and late shipments.",
];

const features = [
  {
    title: "Product import",
    desc: "Pick products from the supplier catalog and add them to your store with images, descriptions and variants.",
  },
  {
    title: "Pricing control",
    desc: "Set a markup per store, set custom prices per product, or apply a change to everything, with a confirm step first.",
  },
  {
    title: "Stock and price sync",
    desc: "Runs on a schedule. Discontinued products are tagged, not deleted, and untagged if they come back.",
  },
  {
    title: "Order flow",
    desc: "Paid orders are checked (address, phone, minimum order, availability) and sent to the supplier. If one is blocked, a plain message says why.",
  },
  {
    title: "Admin pages in Shopify's design",
    desc: "Home with a setup checklist, Products, Orders, History, Pricing, FAQ and Help, built with Shopify's own Polaris components. Every action has loading, result and empty states.",
  },
  {
    title: "Internal operator console",
    desc: "A private view for me: store list with plan filter, failed jobs with retry, order checks, paging and filters.",
  },
];

const steps = [
  { title: "Install", desc: "The merchant installs the app from Shopify. No code, no setup call." },
  { title: "Connect", desc: "They paste in their supplier key. The app checks it and follows a short setup checklist." },
  { title: "Import", desc: "They choose products and set their markup. The app adds them to the store." },
  { title: "Orders", desc: "When an order is paid, the app checks it and sends it to the supplier. Price and stock stay up to date on their own." },
];

const production = [
  {
    title: "Built for scale.",
    text: "Designed to run 50+ stores and 10,000+ products. Every record belongs to one store, big imports use bulk operations, and Shopify's API rate limits are respected.",
  },
  {
    title: "Secure.",
    text: "Supplier keys are encrypted, webhooks are verified, and the app asks Shopify for only the permissions it needs.",
  },
  {
    title: "Ready for review.",
    text: "Prepared for the Shopify App Store review: design rules, billing, privacy and permissions.",
  },
];

const stack = [
  "Shopify CLI",
  "React Router",
  "TypeScript",
  "Prisma",
  "Admin GraphQL API",
  "App Bridge",
  "Polaris web components",
  "Webhooks with signature checks",
  "Background job queue with retries",
  "Vitest (470+ tests)",
  "zod validation",
  "Multi-store design",
];

const learned = [
  {
    title: "What I delivered",
    items: [
      "A working Shopify app on a dev store: product import, price and stock sync, per-store pricing, order checks and order sending, all in Shopify's own design system.",
      "An internal operator console to watch every store: plans, failed jobs with retry, order checks, paging and filters.",
      "470+ automated tests covering sync, pricing and order mapping.",
    ],
  },
  {
    title: "What worked",
    items: [
      "Designing for many stores from day one. Every record is keyed by store, so adding a store is configuration, not new code.",
      "Validating every supplier response with strict schemas. When the supplier's data changed, the app failed loudly with a clear message instead of quietly importing bad data.",
      "Tagging discontinued products instead of deleting or hiding them. Store owners keep control, and nothing disappears from their shop.",
      "Plain-language error messages. \"The supplier refused the order: minimum order not met\" saves far more support time than \"Error 422\".",
    ],
  },
  {
    title: "What I would do differently",
    items: [
      "Check the supplier's order rules (required fields, minimum order, availability) before building the order flow, not after the first blocked test order.",
      "Ask early which Shopify checkout settings the app depends on. One example is requiring a phone number at checkout, which has no API and has to be a setup step.",
      "Write the merchant help text and FAQ alongside each feature, not at the end.",
    ],
  },
  {
    title: "What surprised me",
    items: [
      "How much of the work is the edges: orders that fail halfway, discontinued items, rate limits, and expired payment links.",
      "Shopify's design and review rules changed how I built the admin pages. Using their components throughout was faster than custom styling.",
      "A good test order found more real problems than any amount of reading the API docs.",
    ],
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://saravan.dev" },
        { "@type": "ListItem", position: 2, name: "Portfolio", item: "https://saravan.dev/portfolio" },
        {
          "@type": "ListItem",
          position: 3,
          name: "Shopify App Development",
          item: "https://saravan.dev/shopify-app-development",
        },
      ],
    },
    {
      "@type": "WebPage",
      name: "Shopify App Development: Case Study",
      url: "https://saravan.dev/shopify-app-development",
      author: { "@type": "Person", name: "Saravana Krishna", url: "https://saravan.dev" },
    },
  ],
};

const page = () => {
  return (
    <NikolasLayout>
      <main className="cs">
        <div className="container">
          {/* 1. Hero */}
          <section aria-labelledby="cs-title">
            <span className="eyebrow">Open for app projects</span>
            <h1 id="cs-title">Shopify App Development</h1>
            <p className="lead">
              I design and build custom Shopify apps for founders and store
              owners: the product thinking, the backend, the admin screens, the
              testing, and the preparation for App Store review.
            </p>
            <p className="lead" style={{ marginTop: 12 }}>
              I work solo, so you talk to the person writing the code. If you
              have an app idea, I&apos;d like to hear it.
            </p>
            <div className="btn-row">
              <a className="cs-btn" href={CONTACT_LINK} target="_blank" rel="noopener noreferrer">
                Let&apos;s talk
              </a>
              <a className="cs-btn ghost" href="#recent-app">
                See a recent app
              </a>
            </div>
          </section>

          {/* Recent app */}
          <section id="recent-app" aria-labelledby="cs-recent">
            <span className="eyebrow">Recent app</span>
            <h2 id="cs-recent" style={{ marginBottom: 12 }}>
              A wholesale catalog connected to Shopify stores
            </h2>
            <p style={{ marginBottom: 16 }}>
              <span className="partner-badge">Built as a Shopify Partner</span>
            </p>
            <p>
              Merchants install the app, add their supplier key and choose
              products. The app imports them, keeps price and stock up to date,
              and sends paid orders to the supplier.
            </p>
            {APP_URL && (
              <a className="cs-btn" href={APP_URL} target="_blank" rel="noopener noreferrer">
                View the app
              </a>
            )}
            <div className="meta">
              <div>
                <strong>My role</strong>
                <span>Solo developer, as a Shopify Partner</span>
              </div>
              <div>
                <strong>What I did</strong>
                <span>Product design, backend, Shopify admin UI, testing</span>
              </div>
              <div>
                <strong>Status</strong>
                <span>Prepared for the Shopify App Store</span>
              </div>
            </div>
          </section>

          {/* 2. Problem */}
          <section aria-labelledby="cs-problem">
            <h2 id="cs-problem">The problem it solves</h2>
            <p style={{ marginBottom: 20 }}>
              Store owners who sell supplier products do the same slow work every
              week:
            </p>
            <ul className="problem-list">
              {problem.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>

          {/* 3. Features */}
          <section aria-labelledby="cs-features">
            <h2 id="cs-features">What the app does</h2>
            <div className="cards">
              {features.map((f, i) => (
                <article className="card" key={f.title}>
                  <span className="num">0{i + 1}</span>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 4. How it works */}
          <section aria-labelledby="cs-how">
            <h2 id="cs-how">How it works</h2>
            <ol className="steps">
              {steps.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Production-grade */}
          <section aria-labelledby="cs-prod">
            <h2 id="cs-prod">Built to be production-grade</h2>
            <ul className="checks">
              {production.map((p) => (
                <li key={p.title}>
                  <strong>{p.title}</strong> {p.text}
                </li>
              ))}
            </ul>
          </section>

          {/* 5. Tech stack */}
          <section aria-labelledby="cs-stack">
            <h2 id="cs-stack">Tech stack</h2>
            <ul className="badges">
              {stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </section>

          {/* 6. Results: placeholder */}
          <section aria-labelledby="cs-results">
            <h2 id="cs-results">Results and what I learned</h2>
            {/* TODO (optional): add a line with stores live / products synced / orders sent, only if you are free to share it. */}
            <div className="results-grid">
              {learned.map((g) => (
                <div className="card" key={g.title}>
                  <h3>{g.title}</h3>
                  <ul className="checks">
                    {g.items.map((it) => (
                      <li key={it.slice(0, 40)}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 7. CTA */}
          <section aria-labelledby="cs-cta">
            <div className="cta">
              <h2 id="cs-cta" style={{ marginBottom: 0 }}>
                Need a Shopify app? Let&apos;s talk.
              </h2>
              <p>
                I&apos;m taking on custom Shopify app development projects. Tell
                me what you want to build and I&apos;ll reply within 24 hours.
              </p>
              <a className="cs-btn" href={CONTACT_LINK} target="_blank" rel="noopener noreferrer">
                Book a 15-minute call
              </a>
              <a className="cs-btn ghost" href={WA_LINK} target="_blank" rel="noopener noreferrer">
                WhatsApp me
              </a>
            </div>
          </section>
        </div>
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </NikolasLayout>
  );
};
export default page;
