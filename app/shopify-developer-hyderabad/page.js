import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Developer for Hyderabad Brands",
  description: "Shopify developer for Hyderabad D2C brands: custom theme work, app integrations, migrations and ongoing support.",
  path: "/shopify-developer-hyderabad",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-developer-hyderabad"
      name={"Shopify development for Hyderabad brands"}
      heading={[
  "Shopify developer",
  "for Hyderabad"
]}
      label={"Remote from Bangalore"}
      intro={"For Hyderabad brands that already sell online and now need custom features, a move to Shopify or steady maintenance."}
      waText={"Hi Saravan, I run a brand in Hyderabad"}
      items={[
  {
    "title": "Custom features",
    "desc": "Theme and app functionality for how your business actually sells.",
    "tag": "Custom"
  },
  {
    "title": "Integrations",
    "desc": "Inventory, shipping and CRM connections through APIs.",
    "tag": "API"
  },
  {
    "title": "Migration",
    "desc": "WooCommerce stores moved with redirects planned.",
    "tag": "Migration"
  },
  {
    "title": "Monthly care",
    "desc": "Fixes and improvements on a retainer.",
    "tag": "Support"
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
    "title": "Ettetete",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://ettetete.com/"
  },
  {
    "title": "Taproots",
    "desc": "Custom storefront UI.",
    "tag": "Visit site",
    "url": "https://taprootsva.com/"
  }
]}
      faqTitle={"Hiring from Hyderabad"}
      faq={[
  {
    "id": 1,
    "title": "Do you have an office in Hyderabad?",
    "content": "No. I'm based in Bangalore and work remotely with Hyderabad brands over WhatsApp, video calls and email."
  },
  {
    "id": 2,
    "title": "Can you take over a store someone else built?",
    "content": "Yes. I review the theme and apps first, then fix what matters most."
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
