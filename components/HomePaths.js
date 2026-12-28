import Faq from "@/components/Faq";
import { homeFaq } from "@/utility/homeFaq";
import Link from "next/link";

const rows = [
  { title: "For brands", desc: <>Store builds, redesigns and fixes. See the <Link href="/portfolio">portfolio</Link> and <Link href="/service">services</Link>.</>, href: "/portfolio", tag: "See work" },
  { title: "For agencies", desc: "Overflow theme and CRO work under your brand. 15+ projects delivered with a single agency partner.", href: "/agencies", tag: "Partner plans" },
  { title: "Shopify services", desc: <><Link href="/shopify-theme-development">Theme development</Link> and <Link href="/shopify-liquid-development">Liquid work</Link>, plus an <Link href="/shopify-ai-readiness-audit">AI-ready store audit</Link>.</>, href: "/service", tag: "All services" },
  { title: "India", desc: <>Remote across India, based in <Link href="/shopify-developer-bangalore">Bangalore</Link>.</>, href: "/shopify-developer-india", tag: "All India" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaq.map((q) => ({ "@type": "Question", name: q.title, acceptedAnswer: { "@type": "Answer", text: q.content } })),
};

const HomePaths = () => (
  <>
    <div className="nicolas_sm_experience">
      <div className="container">
        <div className="nicolas_sm_main_title">
          <div className="left"><span>// Where to start</span></div>
          <div className="center"><p>100+ e-commerce builds and 8+ years, for brands and for the agencies that serve them.</p></div>
          <div className="right">
            <a href="https://calendly.com/saravan1996-krishna/15min" target="_blank" rel="noopener noreferrer">(( Book a call ))</a>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="extra_container">
          <div className="experience_in">
            {rows.map((r) => (
              <div className="list_inner" key={r.title}>
                <div className="left"><p>{r.title}</p></div>
                <div className="center"><p>{r.desc}</p></div>
                <div className="right"><Link href={r.href}><span>{r.tag}</span></Link></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    <div className="nicolas_sm_question">
      <div className="container">
        <div className="extra_container">
          <div className="question_in">
            <div className="main_title"><h3>Before you hire</h3></div>
            <Faq data={homeFaq} />
          </div>
        </div>
      </div>
    </div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  </>
);
export default HomePaths;
