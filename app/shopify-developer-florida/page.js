import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Developer for Florida Brands",
  description: "Shopify developer for Florida brands in Miami and beyond: new stores, redesigns, migrations and ongoing fixes.",
  path: "/shopify-developer-florida",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-developer-florida"
      name={"Shopify development for Florida brands"}
      heading={[
  "Shopify developer",
  "for Florida"
]}
      label={"Remote from India"}
      intro={"For Florida brands that have outgrown a starter theme, or need a developer on call without the cost of an agency retainer they won't use."}
      waText={"Hi Saravan, I run a brand in Florida"}
      items={[
  {
    "title": "New stores",
    "desc": "A clean build from your brand assets.",
    "tag": "Build"
  },
  {
    "title": "Redesigns",
    "desc": "A new look while keeping your products, URLs and tracking in place.",
    "tag": "Redesign"
  },
  {
    "title": "International shoppers",
    "desc": "Shopify Markets setup for selling beyond the US.",
    "tag": "Markets"
  },
  {
    "title": "Fixes on demand",
    "desc": "Small changes billed by the hour.",
    "tag": "Support"
  }
]}
      workLabel={"Selected stores"}
      work={[
  {
    "title": "Timba",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://bytimba.com/"
  },
  {
    "title": "Mighty Lucky",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://mighty-lucky.com/"
  },
  {
    "title": "Taproots",
    "desc": "Custom storefront UI.",
    "tag": "Visit site",
    "url": "https://taprootsva.com/"
  }
]}
      faqTitle={"Hiring from Florida"}
      faq={[
  {
    "id": 1,
    "title": "Are you based in Florida?",
    "content": "No. I'm in Bangalore, India, and work remotely with Florida brands and agencies."
  },
  {
    "id": 2,
    "title": "How quickly do you reply?",
    "content": "Within 24 hours. Florida mornings overlap my evening for calls."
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
