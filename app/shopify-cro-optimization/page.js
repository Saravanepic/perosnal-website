import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify CRO — Conversion Rate Optimisation Service",
  description: "Shopify conversion rate optimisation: product page, cart and landing page improvements, speed fixes and test variants.",
  path: "/shopify-cro-optimization",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-cro-optimization"
      name={"Shopify conversion rate optimisation"}
      heading={[
  "Shopify CRO",
  "service"
]}
      label={"Convert more of your traffic"}
      intro={"For stores that get visitors but not enough orders. I look at the pages where buyers decide, fix what gets in the way and build variants you can test."}
      waText={"Hi Saravan, I want to improve my Shopify conversion rate"}
      items={[
  {
    "title": "Store review",
    "desc": "Theme, apps and key pages checked first, with fixes listed by likely impact.",
    "tag": "Audit"
  },
  {
    "title": "Product pages",
    "desc": "Clearer images, variants, delivery and returns information, and a buy button that stays in reach.",
    "tag": "PDP"
  },
  {
    "title": "Cart",
    "desc": "Fewer surprises between adding to cart and starting checkout.",
    "tag": "Cart"
  },
  {
    "title": "Landing pages",
    "desc": "Pages matched to the ad or email that sent the visitor.",
    "tag": "Traffic"
  },
  {
    "title": "Test variants",
    "desc": "Alternative sections built so you can compare them with your current page.",
    "tag": "Testing"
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
    "title": "Timba",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://bytimba.com/"
  }
]}
      faqTitle={"Shopify CRO questions"}
      faq={[
  {
    "id": 1,
    "title": "Can you promise a higher conversion rate?",
    "content": "No. Traffic, pricing and product all affect it. I can fix clear problems and set up changes so you can measure them."
  },
  {
    "id": 2,
    "title": "Do I need a redesign?",
    "content": "Often not. Targeted changes to your current theme are usually the first step."
  },
  {
    "id": 3,
    "title": "How is it priced?",
    "content": "A fixed quote for a defined set of changes, or $35/hour for ongoing work."
  }
]}
    />
  );
}
