import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Liquid Developer \u2014 Custom Sections & Fixes",
  description: "Freelance Shopify Liquid developer for custom sections, metafield features, theme bug fixes and app code clean-up. Work directly with me, $35/hour.",
  path: "/shopify-liquid-development",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-liquid-development"
      name={"Shopify Liquid development"}
      heading={[
  "Shopify Liquid",
  "developer"
]}
      label={"Code-level Shopify work"}
      intro={"For stores that already have a theme they like and need something it can't do. I write Liquid, JavaScript and CSS inside your existing theme, without rebuilding it."}
      price={"35"}
      waText={"Hi Saravan, I need help with Shopify Liquid code"}
      items={[
  {
    "title": "Custom sections and blocks",
    "desc": "New sections with settings, so your team edits them in the theme editor.",
    "tag": "Sections"
  },
  {
    "title": "Metafields and metaobjects",
    "desc": "Size charts, ingredient lists, specs and other per-product content driven by data.",
    "tag": "Data"
  },
  {
    "title": "Product page logic",
    "desc": "Variant behaviour, bundles, swatches, conditional messages and cart features.",
    "tag": "Features"
  },
  {
    "title": "Theme bug fixes",
    "desc": "Broken layouts, script errors and problems that appeared after a theme update.",
    "tag": "Fixes"
  },
  {
    "title": "App code clean-up",
    "desc": "Removing leftover snippets and scripts from uninstalled apps that slow the store down.",
    "tag": "Speed"
  }
]}
      workLabel={"Example work"}
      work={[
  {
    "title": "The Roasters Pack",
    "desc": "Custom quiz app on a Shopify store.",
    "tag": "Visit site",
    "url": "https://theroasterspack.com/"
  },
  {
    "title": "Taproots",
    "desc": "Custom storefront UI.",
    "tag": "Visit site",
    "url": "https://taprootsva.com/"
  }
]}
      faqTitle={"Working with a Liquid developer"}
      faq={[
  {
    "id": 1,
    "title": "Can you add a feature without changing my theme?",
    "content": "Usually, yes. Most features can be added as a section, block or snippet inside your current theme."
  },
  {
    "id": 2,
    "title": "Will a theme update overwrite your changes?",
    "content": "It can if core theme files are edited. I keep custom work in separate sections and snippets where possible, which makes updates easier to handle."
  },
  {
    "id": 3,
    "title": "How is small Liquid work priced?",
    "content": "At $35/hour. Send the store link and what you need, and I'll reply within 24 hours with an estimate."
  },
  {
    "id": 4,
    "title": "Do I need an app instead?",
    "content": "Not always. If a feature can be built cleanly in the theme, you avoid a monthly app fee and extra scripts. If it needs a backend, an app is the right choice."
  }
]}
    />
  );
}
