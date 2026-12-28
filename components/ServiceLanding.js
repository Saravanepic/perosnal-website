import Local from "@/components/Local";
import Faq from "@/components/Faq";
import NikolasLayout from "@/layouts/NikolasLayout";
import Link from "next/link";

const BASE_URL = "https://saravan.dev";
const CALENDLY_LINK = "https://calendly.com/saravan1996-krishna/15min";

// Shared layout for the service landing pages. Each page supplies its own copy, so keep
// the content genuinely different between pages (near-duplicates hurt search ranking).
const ServiceLanding = ({ path, name, heading, label, intro, items, workLabel, work, faqTitle, faq, waText, price }) => {
  const url = `${BASE_URL}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        url,
        provider: { "@id": `${BASE_URL}/#service` },
        ...(price && { offers: { "@type": "Offer", price, priceCurrency: "USD" } }),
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
  const rows = (list) => (
    <div className="container">
      <div className="extra_container">
        <div className="experience_in">
          {list.map((item) => (
            <div className="list_inner" key={item.title}>
              <div className="left">
                <p>{item.title}</p>
              </div>
              <div className="center">
                <p><Local>{item.desc}</Local></p>
              </div>
              <div className="right">
                {item.url ? (
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    <span>{item.tag}</span>
                  </a>
                ) : (
                  <span>{item.tag}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <NikolasLayout>
      <div className="nicolas_sm_page_title">
        <div className="container">
          <div className="page_title_in">
            <h1>
              <span className="underline">{heading[0]}</span>
              <span className="stroke_text"> {heading[1]}</span>
            </h1>
          </div>
        </div>
      </div>
      <div className="nicolas_sm_experience">
        <div className="container">
          <div className="nicolas_sm_main_title">
            <div className="left">
              <span>// {label}</span>
            </div>
            <div className="center">
              <p><Local>{intro}</Local></p>
            </div>
            <div className="right">
              <Link
                href={`https://wa.me/919494962048?text=${encodeURIComponent(waText)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                (( WhatsApp me ))
              </Link>
            </div>
          </div>
        </div>
        {rows(items)}
      </div>
      <div className="nicolas_sm_experience">
        <div className="container">
          <div className="nicolas_sm_main_title">
            <div className="left">
              <span>// {workLabel}</span>
            </div>
            <div className="center">
              <p>
                More in the <Link href="/portfolio">portfolio</Link>. Agencies can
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
        {rows(work)}
      </div>
      <div className="nicolas_sm_question" id="question">
        <div className="container">
          <div className="extra_container">
            <div className="question_in">
              <div className="main_title">
                <h3>{faqTitle}</h3>
              </div>
              <Faq data={faq} />
            </div>
          </div>
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </NikolasLayout>
  );
};
export default ServiceLanding;
