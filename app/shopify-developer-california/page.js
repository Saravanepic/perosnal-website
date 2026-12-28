import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Developer for California Brands",
  description: "Freelance Shopify developer for California fashion, beauty and wellness brands. Remote from India, with Pacific time planned in.",
  path: "/shopify-developer-california",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-developer-california"
      name={"Shopify development for California brands"}
      heading={[
  "Shopify developer",
  "for California"
]}
      label={"Remote from India"}
      intro={"For fashion, beauty and wellness brands in Los Angeles, San Diego and the Bay Area that need a senior developer without adding a full-time hire."}
      waText={"Hi Saravan, I run a brand in California"}
      items={[
  {
    "title": "Fashion",
    "desc": "Variant swatches, size guides, lookbook sections and drop-day landing pages.",
    "tag": "Apparel"
  },
  {
    "title": "Beauty",
    "desc": "Ingredient and shade content driven by metafields, with bundles and routines.",
    "tag": "Beauty"
  },
  {
    "title": "Wellness",
    "desc": "Product education sections and subscription app setup.",
    "tag": "Wellness"
  },
  {
    "title": "Overnight progress",
    "desc": "Send changes during your day; the time difference lets work move while you're offline.",
    "tag": "Async"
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
      faqTitle={"Hiring from California"}
      faq={[
  {
    "id": 1,
    "title": "Are you based in California?",
    "content": "No. I'm in Bangalore, India, and work remotely with California brands and agencies."
  },
  {
    "id": 2,
    "title": "How do we handle Pacific time?",
    "content": "India is 12.5 to 13.5 hours ahead. Calls go in your morning, which is my evening, and the rest runs on written updates."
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
