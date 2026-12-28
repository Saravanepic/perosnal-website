import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Plus Developer — Theme, CRO & Migration",
  description: "Freelance Shopify Plus developer for theme work, CRO, migrations and checkout customisation. Remote from India, 8+ years.",
  path: "/shopify-plus-developer",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-plus-developer"
      name={"Shopify Plus development"}
      heading={[
  "Shopify Plus",
  "developer"
]}
      label={"For Plus stores"}
      intro={"Senior development help for Shopify Plus brands and the agencies that run them: theme features, conversion work, migrations and checkout customisation, directly with the person writing the code."}
      waText={"Hi Saravan, I need help with a Shopify Plus store"}
      items={[
  {
    "title": "Theme features",
    "desc": "Custom Online Store 2.0 sections and metafield-driven features your team can edit.",
    "tag": "Theme"
  },
  {
    "title": "Checkout customisation",
    "desc": "Checkout changes using Shopify's supported extensibility options. We confirm what your plan allows before building.",
    "tag": "Checkout"
  },
  {
    "title": "Integrations",
    "desc": "Storefront API work and connections to the tools your store already uses.",
    "tag": "API"
  },
  {
    "title": "Migration to Plus",
    "desc": "Moving a store from another platform with products, content and redirects planned.",
    "tag": "Migration"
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
    "title": "Taproots",
    "desc": "Custom storefront UI.",
    "tag": "Visit site",
    "url": "https://taprootsva.com/"
  },
  {
    "title": "The Roasters Pack",
    "desc": "Custom quiz app on a Shopify store.",
    "tag": "Visit site",
    "url": "https://theroasterspack.com/"
  }
]}
      faqTitle={"Working on Shopify Plus"}
      faq={[
  {
    "id": 1,
    "title": "Do you work with our existing agency?",
    "content": "Yes. I can take overflow theme and CRO work alongside your agency, or work directly with your team."
  },
  {
    "id": 2,
    "title": "How is Plus work priced?",
    "content": "A fixed quote for scoped projects, $35/hour for smaller tasks, or a monthly retainer from $1,200 for 40 hours."
  },
  {
    "id": 3,
    "title": "Do you sign an NDA?",
    "content": "Yes, before you share store access or client material."
  }
]}
    />
  );
}
