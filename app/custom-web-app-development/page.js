import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Custom Web App & JavaScript Development",
  description: "Custom web apps, dashboards and JavaScript features with React and Next.js, including Shopify apps and third-party API integrations.",
  path: "/custom-web-app-development",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/custom-web-app-development"
      name={"Custom app and JavaScript development"}
      heading={[
  "Custom app and",
  "JavaScript solutions"
]}
      label={"When off-the-shelf isn't enough"}
      intro={"For features no theme or plugin covers: a quiz, a dashboard, a portal or a connection between two tools. Built with JavaScript, React and Next.js."}
      waText={"Hi Saravan, I need a custom app or JavaScript feature"}
      items={[
  {
    "title": "Web apps and portals",
    "desc": "Dashboards and customer or team portals in React and Next.js.",
    "tag": "Apps"
  },
  {
    "title": "Shopify apps",
    "desc": "Custom apps for stores that need a backend. See the app case study on this site.",
    "tag": "Shopify"
  },
  {
    "title": "API integrations",
    "desc": "Moving data between your site and the tools you already use.",
    "tag": "API"
  },
  {
    "title": "Small features",
    "desc": "Quizzes, calculators, configurators and other JavaScript add-ons.",
    "tag": "JavaScript"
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
    "title": "Supplier-sync Shopify app",
    "desc": "Imports products, syncs price and stock, forwards orders.",
    "tag": "Case study",
    "url": "https://saravan.dev/shopify-app-development"
  }
]}
      faqTitle={"App and JavaScript questions"}
      faq={[
  {
    "id": 1,
    "title": "Do I need a custom app?",
    "content": "Not always. If an existing tool does the job well, I'll say so."
  },
  {
    "id": 2,
    "title": "How is it priced?",
    "content": "A fixed quote for a defined scope, or an hourly rate for ongoing work. The rate is $35/hour."
  },
  {
    "id": 3,
    "title": "Who maintains it afterwards?",
    "content": "I can, or I hand the code over to your team."
  }
]}
    />
  );
}
