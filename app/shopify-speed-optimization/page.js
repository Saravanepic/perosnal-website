import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Speed Optimisation Service",
  description: "Speed up a slow Shopify store: theme code, images, third-party scripts, app leftovers and Core Web Vitals.",
  path: "/shopify-speed-optimization",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-speed-optimization"
      name={"Shopify speed optimisation"}
      heading={[
  "Shopify speed",
  "optimisation"
]}
      label={"Make the store load faster"}
      intro={"Slow stores usually carry extra scripts, oversized images and leftovers from uninstalled apps. I find what is slowing yours and fix it in the theme."}
      waText={"Hi Saravan, my Shopify store is slow"}
      items={[
  {
    "title": "Measure first",
    "desc": "Lighthouse and Core Web Vitals checks on your key templates before any change.",
    "tag": "Baseline"
  },
  {
    "title": "Apps and scripts",
    "desc": "Removing leftover snippets and delaying scripts that aren't needed straight away.",
    "tag": "Scripts"
  },
  {
    "title": "Images and video",
    "desc": "Right sizes, modern formats and lazy loading.",
    "tag": "Media"
  },
  {
    "title": "Theme code",
    "desc": "Lighter Liquid, CSS and JavaScript where the theme does more than it needs to.",
    "tag": "Liquid"
  },
  {
    "title": "Before and after",
    "desc": "The same measurements again, so you can see what changed.",
    "tag": "Report"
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
    "title": "Mighty Lucky",
    "desc": "Shopify store.",
    "tag": "Visit site",
    "url": "https://mighty-lucky.com/"
  }
]}
      faqTitle={"Speed questions"}
      faq={[
  {
    "id": 1,
    "title": "What score will I get?",
    "content": "It depends on your apps and content, so I don't promise a number. I report the before and after measurements."
  },
  {
    "id": 2,
    "title": "Will my design change?",
    "content": "No, unless a specific element is the cause and you agree to change it."
  },
  {
    "id": 3,
    "title": "How is it priced?",
    "content": "A fixed quote after the first check, or $35/hour."
  }
]}
    />
  );
}
