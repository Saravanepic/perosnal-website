import Faq from "@/components/Faq";
import NikolasLayout from "@/layouts/NikolasLayout";
import Link from "next/link";
import { pageMeta } from "@/utility/seo";

const WA_LINK =
  "https://wa.me/919494962048?text=Hi%20Saravan%2C%20I%27m%20looking%20for%20a%20Shopify%20developer%20in%20Bangalore";
const CALENDLY_LINK = "https://calendly.com/saravan1996-krishna/15min";

export const metadata = pageMeta({
  title: "Freelance Shopify Developer in Bangalore — Liquid, Themes & CRO",
  description:
    "Hire a freelance Shopify developer in Bangalore: 8+ years, 100+ e-commerce builds for brands and agencies. Liquid themes, CRO, Figma-to-Shopify. Stores from $1,250.",
  path: "/shopify-developer-bangalore",
});

const services = [
  {
    title: "Custom Shopify theme development",
    desc: "Online Store 2.0 themes and custom sections written in Liquid, with editable settings in the theme editor, so your team can change content without a developer.",
    tag: "Liquid",
  },
  {
    title: "Figma to Shopify",
    desc: "Pixel-accurate builds from your Figma or XD designs: responsive, accessible and fast on mobile, where most D2C traffic lands.",
    tag: "Design to code",
  },
  {
    title: "Shopify CRO",
    desc: "Product page, cart and landing page improvements, plus checkout-flow and UX fixes aimed at turning more of your existing traffic into orders.",
    tag: "Growth",
  },
  {
    title: "Speed & Core Web Vitals",
    desc: "Theme clean-ups, image and script optimisation and app audits to cut load time and layout shift.",
    tag: "Performance",
  },
  {
    title: "Apps, integrations & Shopify Plus",
    desc: "Storefront API work, third-party integrations, metafield-driven features and Shopify Plus customisations.",
    tag: "Custom",
  },
  {
    title: "Migrations to Shopify",
    desc: "Moving a WooCommerce or custom-built store to Shopify while keeping products, URLs and SEO intact.",
    tag: "Migration",
  },
];

const proof = [
  { label: "Experience", value: "8+ years in web development" },
  { label: "Track record", value: "100+ e-commerce builds for brands and agencies" },
  { label: "Based in", value: "Bangalore, India (IST)" },
  { label: "Response", value: "Reply within 24 hours" },
];

const faq = [
  {
    id: 1,
    title: "Are you a freelance Shopify developer based in Bangalore?",
    content:
      "Yes. I'm an independent Shopify developer based in Bangalore, India, with 8+ years of experience. I work directly with brands and as a white-label developer for agencies, in Bangalore and remotely with clients in the US, UK, Europe and Australia.",
  },
  {
    id: 2,
    title: "How much does it cost to hire a Shopify developer in Bangalore?",
    content:
      "Full Shopify store builds start at $1,250. Custom web development is billed at $35/hour, and agencies can book a retainer from $1,200/month for 40 hours. Send your scope and I'll come back with a fixed quote and timeline.",
  },
  {
    id: 3,
    title: "Do you write custom Liquid code or just configure themes?",
    content:
      "Both, depending on what the store needs. I build custom sections, snippets and templates in Liquid, wire them to metafields and theme settings, and customise existing Online Store 2.0 themes when that is the faster route.",
  },
  {
    id: 4,
    title: "Can you build from a Figma design?",
    content:
      "Yes. Figma-to-Shopify is a core service: I turn your designs into responsive, editable theme sections, and flag anything that won't translate well to Shopify before the build starts.",
  },
  {
    id: 5,
    title: "Can you improve the speed and conversion rate of my existing store?",
    content:
      "Yes. I start with an audit of your theme, apps, product pages and checkout flow, then fix the biggest speed and conversion bottlenecks first, with targeted Liquid and frontend changes rather than a full rebuild.",
  },
  {
    id: 6,
    title: "How do I get started?",
    content:
      "Message me on WhatsApp or book a 15-minute call. Share your store link or designs, the scope and your timeline, and I'll reply within 24 hours with next steps.",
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
          name: "Shopify Developer in Bangalore",
          item: "https://saravan.dev/shopify-developer-bangalore",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://saravan.dev/shopify-developer-bangalore#service",
      name: "Freelance Shopify development in Bangalore",
      serviceType: "Shopify development",
      url: "https://saravan.dev/shopify-developer-bangalore",
      provider: { "@id": "https://saravan.dev/#service" },
      areaServed: [
        { "@type": "City", name: "Bangalore" },
        { "@type": "Country", name: "India" },
      ],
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

const page = () => {
  return (
    <NikolasLayout>
      {/* Page_title */}
      <div className="nicolas_sm_page_title">
        <div className="container">
          <div className="page_title_in">
            <h1>
              <span className="underline">Shopify developer</span>
              <span className="stroke_text"> in </span>
              <span className="underline">Bangalore</span>
            </h1>
          </div>
        </div>
      </div>
      {/* /Page_title */}
      {/* Intro + services */}
      <div className="nicolas_sm_experience">
        <div className="container">
          <div className="nicolas_sm_main_title">
            <div className="left">
              <span>// Freelance Shopify developer</span>
            </div>
            <div className="center">
              <p>
                I&apos;m Saravan, a freelance Shopify developer in Bangalore with
                8+ years of experience and 100+ e-commerce builds for brands and agencies. I write
                custom Liquid themes, turn Figma designs into fast Shopify
                stores and fix the speed and conversion problems that cost
                brands sales.
              </p>
            </div>
            <div className="right">
              <Link href={WA_LINK} target="_blank" rel="noopener noreferrer">
                (( WhatsApp me ))
              </Link>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="extra_container">
            <div className="experience_in">
              {services.map((item) => (
                <div className="list_inner" key={item.title}>
                  <div className="left">
                    <p>{item.title}</p>
                  </div>
                  <div className="center">
                    <p>{item.desc}</p>
                  </div>
                  <div className="right">
                    <span>{item.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* /Intro + services */}
      {/* Proof + links */}
      <div className="nicolas_sm_experience">
        <div className="container">
          <div className="nicolas_sm_main_title">
            <div className="left">
              <span>// Why work with me</span>
            </div>
            <div className="center">
              <p>
                See the work in the <Link href="/portfolio">Shopify portfolio</Link>,
                browse the full list of <Link href="/service">services</Link>, or
                read about <Link href="/about">my background</Link>. Outside Bangalore? I work with brands <Link href="/shopify-developer-india">across India</Link>. Agencies can
                use me as a <Link href="/agencies">white-label developer</Link>.
              </p>
            </div>
            <div className="right">
              <Link href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer">
                (( Book a call ))
              </Link>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="extra_container">
            <div className="experience_in">
              {proof.map((item) => (
                <div className="list_inner" key={item.label}>
                  <div className="left">
                    <p>{item.label}</p>
                  </div>
                  <div className="center">
                    <p>{item.value}</p>
                  </div>
                  <div className="right" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* /Proof + links */}
      {/* FAQ */}
      <div className="nicolas_sm_question" id="question">
        <div className="container">
          <div className="extra_container">
            <div className="question_in">
              <div className="main_title">
                <h3>Hiring a Shopify developer in Bangalore</h3>
              </div>
              <Faq data={faq} />
            </div>
          </div>
        </div>
      </div>
      {/* /FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </NikolasLayout>
  );
};
export default page;
