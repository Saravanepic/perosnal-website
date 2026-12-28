import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Developer for Mumbai Brands",
  description: "Shopify developer for Mumbai fashion, beauty and lifestyle brands, and marketing agencies without in-house Shopify help.",
  path: "/shopify-developer-mumbai",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-developer-mumbai"
      name={"Shopify development for Mumbai brands"}
      heading={[
  "Shopify developer",
  "for Mumbai"
]}
      label={"Remote from Bangalore"}
      intro={"For Mumbai fashion, beauty and lifestyle brands, and the marketing agencies that need Shopify development behind their campaigns."}
      waText={"Hi Saravan, I run a brand in Mumbai"}
      items={[
  {
    "title": "Brand-led design",
    "desc": "Figma or reference designs turned into sections you can edit.",
    "tag": "Design"
  },
  {
    "title": "Campaign pages",
    "desc": "Fast landing pages for launches and influencer traffic.",
    "tag": "Launch"
  },
  {
    "title": "Shade and size content",
    "desc": "Swatches, size guides and product details from metafields.",
    "tag": "PDP"
  },
  {
    "title": "Agency overflow",
    "desc": "Theme and CRO work under your agency's brand, NDA signed.",
    "tag": "Partner"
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
    "title": "Taproots",
    "desc": "Custom storefront UI.",
    "tag": "Visit site",
    "url": "https://taprootsva.com/"
  },
  {
    "title": "Ettetete",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://ettetete.com/"
  }
]}
      faqTitle={"Hiring from Mumbai"}
      faq={[
  {
    "id": 1,
    "title": "Do you have an office in Mumbai?",
    "content": "No. I'm based in Bangalore and work remotely with Mumbai brands over WhatsApp, video calls and email."
  },
  {
    "id": 2,
    "title": "Do you work with agencies in Mumbai?",
    "content": "Yes, on a retainer or per project."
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
