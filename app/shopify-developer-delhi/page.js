import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Developer for Delhi NCR Brands",
  description: "Shopify developer for Delhi, Gurugram and Noida D2C brands: store builds, COD-friendly flows, CRO and speed.",
  path: "/shopify-developer-delhi",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-developer-delhi"
      name={"Shopify development for Delhi NCR brands"}
      heading={[
  "Shopify developer",
  "for Delhi NCR"
]}
      label={"Remote from Bangalore"}
      intro={"For D2C brands in Delhi, Gurugram and Noida that want their store handled by one developer they can message directly."}
      waText={"Hi Saravan, I run a brand in Delhi NCR"}
      items={[
  {
    "title": "Payments and COD",
    "desc": "Setup for Indian payment gateways and cash on delivery.",
    "tag": "Checkout"
  },
  {
    "title": "Mobile first",
    "desc": "Most shoppers are on phones, so pages are built and checked there first.",
    "tag": "Mobile"
  },
  {
    "title": "WhatsApp",
    "desc": "Chat and order-update tools added without slowing the store.",
    "tag": "Support"
  },
  {
    "title": "Ad landing pages",
    "desc": "Pages matched to your Meta and Google campaigns.",
    "tag": "Ads"
  }
]}
      workLabel={"Selected stores"}
      work={[
  {
    "title": "Ettetete",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://ettetete.com/"
  },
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
  }
]}
      faqTitle={"Hiring from Delhi NCR"}
      faq={[
  {
    "id": 1,
    "title": "Do you have an office in Delhi NCR?",
    "content": "No. I'm based in Bangalore and work remotely with Delhi NCR brands over WhatsApp, video calls and email."
  },
  {
    "id": 2,
    "title": "Can you work with our marketing agency?",
    "content": "Yes. I take the development work while your agency runs campaigns."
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
