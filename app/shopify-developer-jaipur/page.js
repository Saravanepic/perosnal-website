import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Developer for Jaipur Brands",
  description: "Shopify developer for Jaipur jewellery, handicraft and textile brands selling in India and abroad.",
  path: "/shopify-developer-jaipur",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-developer-jaipur"
      name={"Shopify development for Jaipur brands"}
      heading={[
  "Shopify developer",
  "for Jaipur"
]}
      label={"Remote from Bangalore"}
      intro={"For Jaipur jewellery, handicraft and textile brands whose products need to be seen closely and shipped far."}
      waText={"Hi Saravan, I run a brand in Jaipur"}
      items={[
  {
    "title": "Product imagery",
    "desc": "Zoom, galleries and video that show craft detail without slowing pages.",
    "tag": "Media"
  },
  {
    "title": "Made to order",
    "desc": "Personalisation fields, lead times and care notes.",
    "tag": "Custom"
  },
  {
    "title": "Story pages",
    "desc": "Sections for your makers, materials and process.",
    "tag": "Story"
  },
  {
    "title": "International orders",
    "desc": "Markets, currencies and shipping information for buyers abroad.",
    "tag": "Export"
  }
]}
      workLabel={"Selected stores"}
      work={[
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
  },
  {
    "title": "Timba",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://bytimba.com/"
  }
]}
      faqTitle={"Hiring from Jaipur"}
      faq={[
  {
    "id": 1,
    "title": "Do you have an office in Jaipur?",
    "content": "No. I'm based in Bangalore and work remotely with Jaipur brands over WhatsApp, video calls and email."
  },
  {
    "id": 2,
    "title": "Can you help us sell outside India?",
    "content": "Yes. Shopify Markets covers currencies and regions; you arrange shipping and customs."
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
