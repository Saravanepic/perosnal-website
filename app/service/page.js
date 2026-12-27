import Partners from "@/components/Partners";
import Service from "@/components/Service";
import TestimonialSlider from "@/components/TestimonialSlider";
import WorkingProcess from "@/components/WorkingProcess";
import NikolasLayout from "@/layouts/NikolasLayout";
import Faq from "@/components/Faq";
import { faqData } from "@/utility/faqData";
import { pageMeta } from "@/utility/seo";
import Link from "next/link";

const servicePages = [
  { href: "/shopify-theme-development", title: "Shopify theme development", desc: "Custom and ready-made theme builds, redesigns and launches." },
  { href: "/shopify-liquid-development", title: "Shopify Liquid development", desc: "Custom sections, metafield features and theme fixes." },
  { href: "/shopify-app-development", title: "Shopify app development", desc: "Custom apps, with a supplier-sync case study." },
  { href: "/shopify-developer-bangalore", title: "Shopify developer in Bangalore", desc: "Services and pricing for Bangalore clients." },
  { href: "/wordpress-developer-india", title: "WordPress developer in India", desc: "WordPress websites, WooCommerce stores and support." },
  { href: "/white-label-wordpress-developer", title: "White-label WordPress development", desc: "WordPress and WooCommerce work for agencies, under their brand." },
];

export const metadata = pageMeta({
  title: "Shopify Development Services — Liquid Themes, CRO & Apps",
  description:
    "Custom Shopify theme development, Shopify CRO, Figma-to-Liquid builds, WordPress and React/Next.js development. Available as a white-label developer for agencies and as a direct partner for brands.",
  path: "/service",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqData.map((q) => ({
    "@type": "Question",
    name: q.title,
    acceptedAnswer: { "@type": "Answer", text: q.content },
  })),
};
const page = () => {
  return (
    <NikolasLayout>
      {" "}
      {/* Page_title */}
      <div className="nicolas_sm_page_title">
        <div className="container">
          <div className="page_title_in">
            <h1>
              <span className="underline">Specialized in</span>
              <span className="stroke_text"> website Development </span>and{" "}
              <span className="stroke_text">ecommerce </span>
              <span className="underline">systems</span>
            </h1>
          </div>
        </div>
      </div>
      {/* /Page_title */}
      {/* Service */}
      <Service sectionNumber="" servicePage />
      {/* /Service */}
      <div className="nicolas_sm_experience">
        <div className="container">
          <div className="extra_container">
            <div className="experience_in">
              {servicePages.map((item) => (
                <div className="list_inner" key={item.href}>
                  <div className="left">
                    <p>{item.title}</p>
                  </div>
                  <div className="center">
                    <p>{item.desc}</p>
                  </div>
                  <div className="right">
                    <Link href={item.href} aria-label={item.title}>
                      <span>Read more</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Testimonials */}
      {/* <TestimonialSlider sectionNumber="" /> */}
      {/* /Testimonials */}
      {/* Partners */}
      {/* <Partners sectionNumber="" /> */}
      {/* /Partners */}
      {/* Process */}
      <WorkingProcess />
      <div className="nicolas_sm_question" id="question">
          <div className="container">
            <div className="extra_container">
              <div className="question_in">
                <div className="main_title">
                  <h3>Have any questions?</h3>
                </div>
                <Faq />
              </div>
            </div>
          </div>
      </div>
      {/* /Process */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </NikolasLayout>
  );
};
export default page;
