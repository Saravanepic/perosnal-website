import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Migration from WooCommerce or Magento",
  description: "Move from WooCommerce, Magento, Salesforce or a custom platform to Shopify, with products, content and redirects planned.",
  path: "/shopify-migration",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/shopify-migration"
      name={"Migration to Shopify"}
      heading={[
  "Shopify migration",
  "service"
]}
      label={"Move to Shopify"}
      intro={"Moving a live store needs a plan for products, customers, order history and search traffic. I plan it, build the new theme and check it before you switch."}
      waText={"Hi Saravan, I want to migrate my store to Shopify"}
      items={[
  {
    "title": "WooCommerce to Shopify",
    "desc": "Products, customers, orders and content moved, with URLs mapped.",
    "tag": "WooCommerce"
  },
  {
    "title": "Magento to Shopify",
    "desc": "Catalog structure and attributes rebuilt with variants and metafields.",
    "tag": "Magento"
  },
  {
    "title": "Salesforce or custom",
    "desc": "Data export, cleanup and import planned around what your current platform allows.",
    "tag": "Other"
  },
  {
    "title": "Redirects and SEO",
    "desc": "301 redirects from old URLs and page titles carried over.",
    "tag": "SEO"
  },
  {
    "title": "Launch checks",
    "desc": "Payments, shipping, tax and tracking tested before the domain moves.",
    "tag": "Launch"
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
      faqTitle={"Migration questions"}
      faq={[
  {
    "id": 1,
    "title": "Will I lose my Google rankings?",
    "content": "Some movement is normal after a platform change. Redirects and matching page content reduce the risk."
  },
  {
    "id": 2,
    "title": "Can customer passwords be moved?",
    "content": "Usually not. Customers activate their accounts again on Shopify."
  },
  {
    "id": 3,
    "title": "What does a migration cost?",
    "content": "It depends on catalog size and custom features. Send your store link and I'll reply with a fixed quote."
  }
]}
    />
  );
}
