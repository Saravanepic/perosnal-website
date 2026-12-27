import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Theme Developer \u2014 Custom Themes from Figma",
  description: "Freelance Shopify theme developer: custom Online Store 2.0 themes from Figma, theme customisation and redesigns. Store builds from $1,250.",
  path: "/shopify-theme-development",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-theme-development"
      name={"Shopify theme development"}
      heading={[
  "Shopify theme",
  "developer"
]}
      label={"Whole-store design builds"}
      intro={"For brands launching a store or redesigning one. I turn your design into an Online Store 2.0 theme, or adapt a ready-made theme when that gets you live sooner."}
      price={"1250"}
      waText={"Hi Saravan, I'm planning a Shopify theme build"}
      items={[
  {
    "title": "Custom theme from Figma or XD",
    "desc": "Your design built as responsive, editable theme templates.",
    "tag": "Custom"
  },
  {
    "title": "Theme setup and customisation",
    "desc": "A ready-made theme configured and adjusted to match your brand.",
    "tag": "Theme based"
  },
  {
    "title": "Redesigns",
    "desc": "A new look for a live store, built on a duplicate theme so the current one keeps selling.",
    "tag": "Redesign"
  },
  {
    "title": "Templates",
    "desc": "Home, collection, product, cart and content pages planned as one system.",
    "tag": "OS 2.0"
  },
  {
    "title": "Launch checks",
    "desc": "Mobile layouts, speed, basic SEO and analytics checked before publishing.",
    "tag": "Launch"
  }
]}
      workLabel={"Theme work"}
      work={[
  {
    "title": "Taproots",
    "desc": "Custom storefront UI.",
    "tag": "Visit site",
    "url": "https://taprootsva.com/"
  },
  {
    "title": "Atal The Label",
    "desc": "Theme-based build.",
    "tag": "Visit site",
    "url": "https://atalthelabel.com"
  },
  {
    "title": "Athletedge",
    "desc": "Theme-based build.",
    "tag": "Visit site",
    "url": "https://athletedge.in/"
  }
]}
      faqTitle={"Planning a theme build"}
      faq={[
  {
    "id": 1,
    "title": "Custom theme or ready-made theme?",
    "content": "A ready-made theme costs less and launches sooner. A custom build makes sense when your design or buying flow doesn't fit an existing theme."
  },
  {
    "id": 2,
    "title": "How much does a Shopify theme build cost?",
    "content": "Store builds start at $1,250 for 5 to 7 pages. Send your designs and scope for a fixed quote."
  },
  {
    "id": 3,
    "title": "How long does it take?",
    "content": "A basic store usually takes 1 to 2 weeks. Fully custom themes depend on the number of templates and features."
  },
  {
    "id": 4,
    "title": "Can my team edit the store afterwards?",
    "content": "Yes. Text, images and section order are editable in the Shopify theme editor."
  }
]}
    />
  );
}
