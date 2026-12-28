import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Developer for Surat Brands",
  description: "Shopify developer for Surat textile, saree and apparel brands moving from wholesale or marketplaces to their own store.",
  path: "/shopify-developer-surat",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-developer-surat"
      name={"Shopify development for Surat brands"}
      heading={[
  "Shopify developer",
  "for Surat"
]}
      label={"Remote from Bangalore"}
      intro={"For Surat textile and apparel businesses that sell through wholesale or marketplaces and want their own direct store."}
      waText={"Hi Saravan, I run a brand in Surat"}
      items={[
  {
    "title": "Large catalogs",
    "desc": "Collections, filters and bulk product uploads that stay manageable.",
    "tag": "Catalog"
  },
  {
    "title": "Fabric and size detail",
    "desc": "Fabric, care and measurement information on each product.",
    "tag": "Apparel"
  },
  {
    "title": "Going direct",
    "desc": "A first store with payments, shipping and tracking set up.",
    "tag": "D2C"
  },
  {
    "title": "Selling abroad",
    "desc": "Currencies and markets for overseas buyers.",
    "tag": "Export"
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
    "title": "Mighty Lucky",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://mighty-lucky.com/"
  },
  {
    "title": "Ice Barrel",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://icebarrel.com/"
  }
]}
      faqTitle={"Hiring from Surat"}
      faq={[
  {
    "id": 1,
    "title": "Do you have an office in Surat?",
    "content": "No. I'm based in Bangalore and work remotely with Surat brands over WhatsApp, video calls and email."
  },
  {
    "id": 2,
    "title": "We've only sold wholesale. Can you help us start?",
    "content": "Yes. We begin with a focused store and add features as orders come in."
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
