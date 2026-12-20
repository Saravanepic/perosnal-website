import Partners from "@/components/Partners";
import Service from "@/components/Service";
import TestimonialSlider from "@/components/TestimonialSlider";
import WorkingProcess from "@/components/WorkingProcess";
import NikolasLayout from "@/layouts/NikolasLayout";
import Faq from "@/components/Faq";
import { faqData } from "@/utility/faqData";
import { pageMeta } from "@/utility/seo";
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
