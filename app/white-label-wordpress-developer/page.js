import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "White-Label WordPress Developer for Agencies",
  description: "White-label WordPress and WooCommerce development for agencies: NDA signed, retainers from $1,200/month for 40 hours, or fixed quotes per project.",
  path: "/white-label-wordpress-developer",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/white-label-wordpress-developer"
      name={"White-label WordPress development for agencies"}
      heading={[
  "White-label WordPress",
  "developer"
]}
      label={"For agencies"}
      intro={"WordPress and WooCommerce development under your agency's name. You keep the client relationship and I do the build, with an NDA signed before I see any client material."}
      waText={"Hi Saravan, I'm from an agency and need white-label WordPress help"}
      items={[
  {
    "title": "Design to WordPress",
    "desc": "Your designers' files built as responsive pages the client can edit.",
    "tag": "Build"
  },
  {
    "title": "WooCommerce projects",
    "desc": "Store setup, custom features and integrations for your e-commerce clients.",
    "tag": "WooCommerce"
  },
  {
    "title": "Care plans",
    "desc": "Updates, fixes and troubleshooting for the sites on your maintenance list.",
    "tag": "Support"
  },
  {
    "title": "Overflow tickets",
    "desc": "Small changes and bug fixes when your team is at capacity.",
    "tag": "Ad hoc"
  },
  {
    "title": "Custom plugins & APIs",
    "desc": "Functionality that off-the-shelf plugins don't cover.",
    "tag": "Custom"
  }
]}
      workLabel={"WordPress work"}
      work={[
  {
    "title": "Mutuals",
    "desc": "Custom UI built with a page builder.",
    "tag": "Visit site",
    "url": "https://mutuals.co.in/"
  },
  {
    "title": "Holdfolio",
    "desc": "Custom WordPress development.",
    "tag": "Visit site",
    "url": "https://holdfolio.com/"
  },
  {
    "title": "JMR Sporting",
    "desc": "Custom development and support.",
    "tag": "Visit site",
    "url": "https://jmrsporting.com/"
  }
]}
      faqTitle={"White-label WordPress questions"}
      faq={[
  {
    "id": 1,
    "title": "Do you sign an NDA?",
    "content": "Yes. I work under your agency's brand and sign your NDA before we see any client material."
  },
  {
    "id": 2,
    "title": "Will you talk to our client?",
    "content": "Only if you want me to. By default I communicate with you, not your client."
  },
  {
    "id": 3,
    "title": "How is white-label WordPress work priced?",
    "content": "A retainer from $1,200/month for 40 hours, a fixed quote per project, or $35/hour for small ad-hoc tasks."
  },
  {
    "id": 4,
    "title": "Can retainer hours be shared across clients and platforms?",
    "content": "Yes. The same hours can go to any of your clients, across WordPress, Shopify or Next.js work."
  }
]}
    />
  );
}
