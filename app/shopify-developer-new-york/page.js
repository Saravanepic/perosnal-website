import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Developer for New York Brands",
  description: "Shopify developer for New York and New Jersey DTC fashion and beauty brands: theme builds, CRO and launch support.",
  path: "/shopify-developer-new-york",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-developer-new-york"
      name={"Shopify development for New York brands"}
      heading={[
  "Shopify developer",
  "for New York"
]}
      label={"Remote from India"}
      intro={"For direct-to-consumer brands around New York and New Jersey, where campaigns move fast and product pages have to keep up."}
      waText={"Hi Saravan, I run a brand in New York"}
      items={[
  {
    "title": "Launches",
    "desc": "Campaign and collection landing pages your team can reuse.",
    "tag": "Campaigns"
  },
  {
    "title": "Conversion",
    "desc": "Product page and cart improvements for paid traffic.",
    "tag": "CRO"
  },
  {
    "title": "Design handoff",
    "desc": "Figma files from your studio or agency built as editable sections.",
    "tag": "Figma"
  },
  {
    "title": "Wholesale and retail",
    "desc": "Theme features that keep online content in step with what you sell elsewhere.",
    "tag": "Retail"
  }
]}
      workLabel={"Selected stores"}
      work={[
  {
    "title": "ENOUGH",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://weareenough.co/"
  },
  {
    "title": "Timba",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://bytimba.com/"
  },
  {
    "title": "Ice Barrel",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://icebarrel.com/"
  }
]}
      faqTitle={"Hiring from New York"}
      faq={[
  {
    "id": 1,
    "title": "Are you based in New York?",
    "content": "No. I'm in Bangalore, India, and work remotely with New York brands and agencies."
  },
  {
    "id": 2,
    "title": "What about Eastern time?",
    "content": "India is 9.5 to 10.5 hours ahead. Your morning overlaps my evening, so calls and reviews fit there."
  },
  {
    "id": 3,
    "title": "How do payment and quotes work?",
    "content": "A fixed quote per project, $35/hour for tasks, or a retainer from $1,200/month for 40 hours. Prices are in USD."
  }
]}
    />
  );
}
