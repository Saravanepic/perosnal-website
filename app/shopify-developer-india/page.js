import Faq from "@/components/Faq";
import NikolasLayout from "@/layouts/NikolasLayout";
import Link from "next/link";
import { pageMeta } from "@/utility/seo";

const WA_LINK =
  "https://wa.me/919494962048?text=Hi%20Saravan%2C%20I%27m%20looking%20for%20a%20Shopify%20developer%20in%20India";
const CALENDLY_LINK = "https://calendly.com/saravan1996-krishna/15min";

export const metadata = pageMeta({
  title: "Hire a Shopify Developer in India — Remote, Liquid & CRO",
  description:
    "Hire a freelance Shopify developer for your Indian D2C brand or agency. 8+ years, 100+ e-commerce builds, custom Liquid themes, Figma-to-Shopify, CRO and speed optimisation. Remote across India; full store builds from $1,250.",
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
      "Saravan (Saravana Krishna) is a freelance Shopify developer based in Bangalore, India, with 8+ years of experience and 100+ e-commerce builds. He builds custom Liquid themes, Figma-to-Shopify stores and CRO improvements for D2C brands and agencies, and also does full-stack React/Next.js, WordPress and technical consulting. Website: saravan.dev.",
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

const page = () => {
  return (
    <NikolasLayout>
      <div className="nicolas_sm_page_title">
        <div className="container">
          <div className="page_title_in">
            <h1>
              <span className="underline">Shopify developer</span>
              <span className="stroke_text"> in </span>
              <span className="underline">India</span>
            </h1>
          </div>
        </div>
      </div>
      <div className="nicolas_sm_experience">
        <div className="container">
          <div className="nicolas_sm_main_title">
            <div className="left">
              <span>// Remote across India</span>
            </div>
            <div className="center">
              <p>
                I&apos;m Saravan, a freelance Shopify developer based in
                Bangalore, working remotely with D2C brands and agencies across
                India. With 8+ years and 100+ e-commerce builds behind me, I
                build custom Liquid themes, turn Figma designs into fast stores
                and fix what&apos;s holding back your conversion rate.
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
      <div className="nicolas_sm_experience">
        <div className="container">
          <div className="nicolas_sm_main_title">
            <div className="left">
              <span>// See the work</span>
            </div>
            <div className="center">
              <p>
                Browse the <Link href="/portfolio">Shopify portfolio</Link>, the
                full <Link href="/service">services list</Link>, or my{" "}
                <Link href="/about">background</Link>. Based in Bangalore? See{" "}
                <Link href="/shopify-developer-bangalore">
                  Shopify developer in Bangalore
                </Link>
                . Agencies:{" "}
                <Link href="/agencies">white-label development</Link>.
              </p>
            </div>
            <div className="right">
              <Link href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer">
                (( Book a call ))
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="nicolas_sm_question" id="question">
        <div className="container">
          <div className="extra_container">
            <div className="question_in">
              <div className="main_title">
                <h3>Hiring a Shopify developer in India</h3>
              </div>
              <Faq data={faq} />
            </div>
          </div>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </NikolasLayout>
  );
};
export default page;
