import Local from "@/components/Local";
import AgencyMotion from "@/components/story/AgencyMotion";
import { pageMeta } from "@/utility/seo";
import { IBM_Plex_Sans, Unbounded } from "next/font/google";
import Link from "next/link";
import "./agencies.css";

const display = Unbounded({ subsets: ["latin"], weight: ["600", "800"], variable: "--ag-display", display: "swap" });
const text = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "600"], variable: "--ag-text", display: "swap" });

const WA_LINK =
  "https://wa.me/919494962048?text=Hi%20Saravan%2C%20I%27m%20reaching%20out%20from%20an%20agency%20about%20white-label%20development";
const CALENDLY_LINK = "https://calendly.com/saravan1996-krishna/15min";

export const metadata = pageMeta({
  title: "Shopify Developer Partner for Agencies",
  description:
    "Senior Shopify developer partner for agencies: overflow theme, CRO and Figma-to-Shopify work, plus WordPress and Next.js. NDA-friendly.",
  path: "/agencies",
});

const capabilities = [
  {
    title: "Figma to Shopify",
    desc: "Pixel-accurate Online Store 2.0 themes and custom sections built from your designers' Figma or XD files.",
    tag: "Liquid",
  },
  {
    title: "Shopify CRO",
    desc: "PDP, cart and landing page improvements, speed fixes and test variants for your retainer clients.",
    tag: "Growth",
  },
  {
    title: "Custom Shopify features",
    desc: "Metafield-driven sections, app integrations, Storefront API work and Shopify Plus customisations.",
    tag: "Shopify Plus",
  },
  {
    title: "Migrations & speed",
    desc: "WooCommerce / custom platform to Shopify migrations and Core Web Vitals clean-ups.",
    tag: "Performance",
  },
  {
    title: "WordPress & WooCommerce",
    desc: "Theme builds, page-builder sites and WooCommerce stores for clients outside Shopify.",
    tag: "WordPress",
    href: "/white-label-wordpress-developer",
  },
  {
    title: "React & Next.js",
    desc: "Headless storefronts, marketing sites and dashboards when a project outgrows a theme.",
    tag: "Headless",
  },
];

const reasons = [
  { label: "White-label", value: "Your brand, NDA signed" },
  { label: "Track record", value: "100+ e-commerce builds for brands and agencies" },
  { label: "Experience", value: "8+ years in web development" },
  { label: "Response", value: "Reply within 24 hours" },
];

const agencyFaq = [
  {
    id: 1,
    title: "Do you work white-label and sign NDAs?",
    content:
      "Yes. I work under your agency's brand and I'm happy to sign your NDA before we see any client material. I communicate with you, not your client, unless you want me on client calls as part of your team.",
  },
  {
    id: 2,
    title: "How does the monthly retainer work?",
    content:
      "Retainers start at $1,200/month for 40 hours of development time that you can spread across your clients' Shopify, WordPress or Next.js work. It gives you predictable capacity without hiring, and larger hour blocks are available.",
  },
  {
    id: 3,
    title: "Can you take on one-off projects instead of a retainer?",
    content:
      "Yes. Send the designs and scope and I'll come back with a fixed quote and timeline. Full Shopify store builds start at $1,250, and smaller ad-hoc tasks are billed at $35/hour.",
  },
  {
    id: 4,
    title: "How do you handle time zones?",
    content:
      "I'm based in Bangalore (IST) and work with agencies in the US, UK, Europe and Australia. Work is handled through clear async updates plus scheduled check-ins, so your team wakes up to progress.",
  },
  {
    id: 5,
    title: "What do you need from us to get started?",
    content:
      "Designs (Figma, XD or a reference site), store or staging access, and the scope. I'll confirm the plan, the timeline and any questions before writing code.",
  },
  {
    id: 6,
    title: "How long does a project take?",
    content: "A Shopify store build of 5 to 7 pages takes 1 to 2 weeks. Larger scopes get a timeline with the fixed quote, agreed before work starts.",
  },
  {
    id: 7,
    title: "How are revisions handled?",
    content: "Revision rounds are agreed with the scope before I start, so you can set the right expectation with your client.",
  },
  {
    id: 8,
    title: "What support do you give after launch?",
    content: "Project work includes 2 weeks of post-launch support. Ongoing maintenance can run on a retainer.",
  },
];

// How an agency project runs, drawn as a diagram
const steps = [
  { title: "You win the client", desc: "You manage the relationship. I communicate with you, not your client, unless you want me on calls." },
  { title: "You send the brief", desc: "Designs (Figma, XD or a reference site), store or staging access, and the scope. NDA signed first." },
  { title: "I confirm the plan", desc: "Plan, timeline and any questions, before writing code." },
  { title: "I build under your name", desc: "Clear async updates plus scheduled check-ins, on time and to spec." },
];

const plans = [
  {
    name: "Dedicated Retainer", from: "From ", price: "$1,200", unit: "/ month",
    features: ["40 development hours per month", "Use hours across any of your clients", "Priority turnaround on your tickets", "Shopify, WordPress & Next.js", "White-label, NDA signed"],
    cta: "Reserve capacity", href: WA_LINK,
  },
  {
    name: "Per Project", price: "Fixed Quote", unit: "/ project",
    features: ["Scope & timeline agreed up front", "Shopify store builds from $1,250", "Ad-hoc tasks at $35/hour", "Milestone-based delivery", "Cross-browser & device QA", "2 weeks post-launch support"],
    cta: "Send a brief", href: "mailto:saravan1996.krishna@gmail.com?subject=Agency project brief",
  },
  {
    name: "Bigger Capacity", price: "Custom Hours", unit: "/ month",
    features: ["Half-time or larger hour blocks", "Ideal for agencies with steady Shopify work", "Join your Slack & project boards", "Ongoing maintenance for your client stores"],
    cta: "Book a call", href: CALENDLY_LINK,
  },
];

const menu = [
  { label: "Handoff", href: "#handoff" },
  { label: "Services", href: "#services" },
  { label: "Plans", href: "#plans" },
  { label: "FAQ", href: "#faq" },
  { label: "For brands", href: "/shopify-developer-india" },
];

// One line drawing per service, on a 320 x 180 drafting sheet
const drawings = [
  <><rect x="30" y="40" width="100" height="100" rx="6" /><path d="M30 68h100M50 90h60M50 108h40" /><path d="M145 90h35m-10-9 10 9-10 9" className="hot" /><rect x="195" y="40" width="96" height="100" rx="6" /><path d="M195 62h96M207 122h44" /><rect x="207" y="74" width="72" height="34" /></>,
  <><path d="M40 145h240M40 145V35" /><path d="M55 125l50-18 45 6 50-40 62-34" className="hot" /><circle cx="105" cy="107" r="5" /><circle cx="200" cy="73" r="5" /></>,
  <><rect x="42" y="38" width="86" height="42" rx="6" /><rect x="192" y="38" width="86" height="42" rx="6" /><rect x="117" y="112" width="86" height="42" rx="6" className="hot" /><path d="M85 80v20h150V80M160 100v12" /></>,
  <><rect x="30" y="55" width="80" height="70" rx="6" /><path d="M30 75h80" /><path d="M125 90h60m-12-10 12 10-12 10" className="hot" /><rect x="200" y="55" width="90" height="70" rx="6" /><path d="M222 92l16 16 30-32" className="hot" /></>,
  <><rect x="60" y="30" width="200" height="124" rx="8" /><path d="M60 56h200M78 74h70v60H78zM164 74h78M164 92h78M164 110h50" /><circle cx="76" cy="43" r="4" className="hot" /></>,
  <><ellipse cx="160" cy="90" rx="100" ry="34" /><ellipse cx="160" cy="90" rx="100" ry="34" transform="rotate(60 160 90)" /><ellipse cx="160" cy="90" rx="100" ry="34" transform="rotate(-60 160 90)" /><circle cx="160" cy="90" r="11" className="hot" /></>,
];

const Drawing = ({ i }) => (
  <svg viewBox="0 0 320 180" aria-hidden="true">
    <g stroke="#f4f1ea22">{[1, 2, 3, 4, 5, 6, 7].map((n) => <path key={n} d={`M${n * 40} 0V180M0 ${n * 40}H320`} />)}</g>
    <g className="ink" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">{drawings[i]}</g>
  </svg>
);

const page = () => {
  return (
    <div className={`ag ${display.variable} ${text.variable}`}>
      <header className="ag-head">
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
        <section className="ag-hero">
          <div className="ag-grid ag-paper" />
          <div className="ag-circle" />
          <div className="ag-intro">
            <h1>Your senior Shopify developer partner for overflow theme &amp; CRO work</h1>
            <p>Extra development capacity for design, marketing and Shopify agencies. You win and manage the client, I build it under your name, on time and to spec.</p>
            <div className="ag-cta">
              <a className="btn" href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer">Book a call</a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer">WhatsApp me</a>
            </div>
          </div>
          <div className="ag-word" aria-hidden="true">
            {[..."Overflow"].map((ch, i) => <span key={i} style={{ animationDelay: `${0.1 + i * 0.05}s` }}>{ch}</span>)}
          </div>
          <div className="ag-draft" aria-hidden="true">
            <div className="ag-win"><div className="ag-url">your-agency.com/client-store</div><div className="ag-rule" /></div>
            <div className="ag-hbox" />
            <div className="ag-tiles"><i /><i /><i /><i /></div>
          </div>
        </section>

        <section className="ag-handoff" id="handoff">
          <div className="ag-stage ag-paper">
            <h2>How the handoff works</h2>
            <ol className="ag-steps">
              {steps.map((step, i) => (
                <li className="ag-step" key={step.title}>
                  {i > 0 && <div className="ag-wire" aria-hidden="true" />}
                  <div className="ag-box">
                    <b>{i + 1}</b>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <ul className="ag-facts">
              {reasons.map((r) => (
                <li key={r.label}><small>{r.label}</small><span>{r.value}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="ag-services" id="services">
          <div className="ag-stage ag-paper">
            <header>
              <h2>What I take off your plate</h2>
              <p>Shopify, WordPress and Next.js work for your retainer and project clients.</p>
            </header>
            <div className="ag-window">
              <ul className="ag-sheets">
                {capabilities.map((item, i) => (
                  <li className="ag-sheet" key={item.title}>
                    <Drawing i={i} />
                    <div>
                      <small>{item.tag}</small>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                      {item.href && <p><Link href={item.href}>White-label WordPress developer</Link></p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="ag-plans" id="plans">
          <h2>Ways to work together</h2>
          <p>Book monthly capacity for ongoing client work, or get a fixed quote for a single project.</p>
          <div className="ag-meter">
            <div className="ag-bars" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <i key={i} />)}</div>
            <p className="ag-hours"><b>40</b> hours a month, yours to split across clients</p>
          </div>
          <div className="ag-cards">
            {plans.map((plan) => (
              <article className="ag-plan" key={plan.name}>
                <h3>{plan.name}</h3>
                <p className="price"><small>{plan.from}</small><Local>{plan.price}</Local> <small>{plan.unit}</small></p>
                <ul>{plan.features.map((f) => <li key={f}><Local>{f}</Local></li>)}</ul>
                <a className="btn" href={plan.href} target={plan.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{plan.cta}</a>
              </article>
            ))}
          </div>
        </section>

        <section className="ag-faq ag-paper" id="faq">
          <div className="wrap">
            <h2>Agency questions</h2>
            {agencyFaq.map((q) => (
              <details key={q.id} open={q.id === 1}>
                <summary><h3>{q.title}</h3></summary>
                <p><Local>{q.content}</Local></p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="ag-foot">
        <h2>Feel free to reach out to me. I&apos;m always open to discuss new projects</h2>
        <div className="links">
          <a href="tel:+919494962048">+91 9494962048</a>
          <a href="mailto:saravan1996.krishna@gmail.com">saravan1996.krishna@gmail.com</a>
          <a href="https://www.linkedin.com/in/saravana-krishna/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer">Book a Slot</a>
        </div>
        <div className="links">
          <Link href="/">Home</Link>
          <Link href="/shopify-developer-india">Shopify developer in India</Link>
          <Link href="/portfolio">Portfolio</Link>
          <Link href="/service">Service</Link>
          <Link href="/about">About</Link>
        </div>
        <small>© {new Date().getFullYear()} All Rights Reserved Saravan</small>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": "https://saravan.dev/agencies#service",
            name: "Shopify developer partner for agencies",
            serviceType: "White-label Shopify development",
            url: "https://saravan.dev/agencies",
            provider: { "@id": "https://saravan.dev/#person" },
            areaServed: ["US", "GB", "EU", "AU", "IN"],
            offers: {
              "@type": "Offer",
              name: "Dedicated developer retainer (40 hours/month)",
              price: "1200",
              priceCurrency: "USD",
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://saravan.dev" },
                  { "@type": "ListItem", position: 2, name: "For agencies", item: "https://saravan.dev/agencies" },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: agencyFaq.map((q) => ({
                  "@type": "Question",
                  name: q.title,
                  acceptedAnswer: { "@type": "Answer", text: q.content },
                })),
              },
            ],
          }),
        }}
      />
      <AgencyMotion />
    </div>
  );
};
export default page;
