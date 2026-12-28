import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "How Much Does a Shopify Developer Cost?",
  description: "Shopify developer pricing: store builds from $1,250, hourly work at $35, retainers from $1,200/month, and what changes a quote.",
  path: "/shopify-developer-cost",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-developer-cost"
      name={"Shopify developer cost"}
      heading={[
  "How much does a",
  "Shopify developer cost?"
]}
      label={"My actual prices"}
      intro={"My rates: store builds start at $1,250, custom development is $35/hour and a retainer is $1,200/month for 40 hours. Here is what each covers and what moves the price."}
      waText={"Hi Saravan, I'd like a Shopify quote"}
      items={[
  {
    "title": "Store build, from $1,250",
    "desc": "5 to 7 pages on a customised theme, mobile-friendly, basic SEO, in 1 to 2 weeks.",
    "tag": "Project"
  },
  {
    "title": "Hourly, $35/hour",
    "desc": "Custom features, fixes, API integrations and performance work.",
    "tag": "Tasks"
  },
  {
    "title": "Retainer, $1,200/month",
    "desc": "40 hours of development each month, used as you need them.",
    "tag": "Ongoing"
  },
  {
    "title": "Extra templates, $100 each",
    "desc": "Additional page layouts beyond the base build.",
    "tag": "Add-on"
  },
  {
    "title": "What raises a quote",
    "desc": "Custom design, a large or complex catalog, integrations, migration and custom app features.",
    "tag": "Factors"
  }
]}
      workLabel={"Selected stores"}
      work={[
  {
    "title": "Ice Barrel",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://icebarrel.com/"
  },
  {
    "title": "ENOUGH",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://weareenough.co/"
  },
  {
    "title": "The Roasters Pack",
    "desc": "Custom quiz app on a Shopify store.",
    "tag": "Visit site",
    "url": "https://theroasterspack.com/"
  }
]}
      faqTitle={"Cost questions"}
      faq={[
  {
    "id": 1,
    "title": "Are theme and app fees included?",
    "content": "No. Paid themes, apps and your Shopify plan are billed to you by their providers."
  },
  {
    "id": 2,
    "title": "Is there support after launch?",
    "content": "Yes, 2 weeks of post-launch support for project work."
  },
  {
    "id": 3,
    "title": "How do I get an exact price?",
    "content": "Send your store link or designs and scope. I reply within 24 hours."
  }
]}
    />
  );
}
