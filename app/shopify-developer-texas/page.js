import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Developer for Texas Brands",
  description: "Shopify developer for Austin, Dallas and Houston brands: custom Liquid, app integrations, migrations and speed work.",
  path: "/shopify-developer-texas",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-developer-texas"
      name={"Shopify development for Texas brands"}
      heading={[
  "Shopify developer",
  "for Texas"
]}
      label={"Remote from India"}
      intro={"For brands in Austin, Dallas and Houston that need custom work their theme and apps can't do on their own."}
      waText={"Hi Saravan, I run a brand in Texas"}
      items={[
  {
    "title": "Custom Liquid",
    "desc": "Features built into your theme so you can drop an app fee where it makes sense.",
    "tag": "Liquid"
  },
  {
    "title": "Integrations",
    "desc": "Connecting your store to inventory, fulfilment or CRM tools through their APIs.",
    "tag": "API"
  },
  {
    "title": "Migration",
    "desc": "Moving from WooCommerce or a custom platform.",
    "tag": "Migration"
  },
  {
    "title": "Speed",
    "desc": "Cleaning up scripts and heavy assets.",
    "tag": "Performance"
  }
]}
      workLabel={"Selected stores"}
      work={[
  {
    "title": "The Roasters Pack",
    "desc": "Custom quiz app on a Shopify store.",
    "tag": "Visit site",
    "url": "https://theroasterspack.com/"
  },
  {
    "title": "Ice Barrel",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://icebarrel.com/"
  },
  {
    "title": "Mighty Lucky",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://mighty-lucky.com/"
  }
]}
      faqTitle={"Hiring from Texas"}
      faq={[
  {
    "id": 1,
    "title": "Are you based in Texas?",
    "content": "No. I'm in Bangalore, India, and work remotely with Texas brands and agencies."
  },
  {
    "id": 2,
    "title": "How do we handle Central time?",
    "content": "India is 10.5 to 11.5 hours ahead. Calls go in your morning, updates arrive while you're away."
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
