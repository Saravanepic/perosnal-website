import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Freelance WordPress Developer in India | WooCommerce",
  description: "Hire a freelance WordPress developer in India (Bangalore): WordPress websites, WooCommerce stores, custom plugins and support. Websites from $950.",
  path: "/wordpress-developer-india",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/wordpress-developer-india"
      name={"Freelance WordPress development in India"}
      heading={[
  "WordPress developer",
  "in India"
]}
      label={"Freelance WordPress developer"}
      intro={"I'm Saravan, a freelance WordPress developer based in Bangalore. I build business websites and WooCommerce stores, write custom features when a plugin is not enough, and keep existing sites running."}
      price={"950"}
      waText={"Hi Saravan, I'm looking for a WordPress developer"}
      items={[
  {
    "title": "Business websites",
    "desc": "Theme setup, mobile-responsive pages, contact forms, blog and basic SEO.",
    "tag": "WordPress"
  },
  {
    "title": "Page-builder sites",
    "desc": "Layouts your team can edit without touching code.",
    "tag": "Builders"
  },
  {
    "title": "WooCommerce stores",
    "desc": "Product catalog, cart and checkout on WordPress.",
    "tag": "WooCommerce"
  },
  {
    "title": "Custom plugins & integrations",
    "desc": "Custom functionality and third-party API connections.",
    "tag": "Custom"
  },
  {
    "title": "Support & maintenance",
    "desc": "Updates, fixes, performance work and troubleshooting on a site you already have.",
    "tag": "Support"
  }
]}
      workLabel={"WordPress work"}
      work={[
  {
    "title": "Laurus Bio",
    "desc": "Custom UI built with a page builder.",
    "tag": "Visit site",
    "url": "https://laurus.bio/"
  },
  {
    "title": "Kraken Sports",
    "desc": "WooCommerce store.",
    "tag": "Visit site",
    "url": "https://krakensports.ca/"
  },
  {
    "title": "Rem Capital",
    "desc": "Custom WordPress development.",
    "tag": "Visit site",
    "url": "https://remcapital.com/"
  },
  {
    "title": "JMR Infotech",
    "desc": "Custom development and ongoing support.",
    "tag": "Visit site",
    "url": "https://jmrinfotech.com/"
  }
]}
      faqTitle={"Hiring a WordPress developer in India"}
      faq={[
  {
    "id": 1,
    "title": "How much does a WordPress website cost?",
    "content": "WordPress websites start at $950 for 5 pages. Additional templates are $100 each. Custom development is billed at $35/hour."
  },
  {
    "id": 2,
    "title": "How long does a WordPress website take?",
    "content": "A 5-page website usually takes 1 to 2 weeks. Larger sites and WooCommerce stores are quoted with their own timeline."
  },
  {
    "id": 3,
    "title": "Can you fix or maintain an existing WordPress site?",
    "content": "Yes. I take on bug fixes, updates, performance work and ongoing support for sites built by others."
  },
  {
    "id": 4,
    "title": "Should I use WooCommerce or Shopify?",
    "content": "WooCommerce suits you if your site already runs on WordPress or needs deep customisation. Shopify suits you if you want hosted checkout and less maintenance. I work with both, including moving WooCommerce stores to Shopify."
  }
]}
    />
  );
}
