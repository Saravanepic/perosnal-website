import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Figma to HTML — Front-End Development",
  description: "Turn Figma or XD designs into responsive HTML, CSS and JavaScript that matches the design and works on every screen.",
  path: "/figma-to-html-development",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/figma-to-html-development"
      name={"Front-end development from design to HTML"}
      heading={[
  "Figma to HTML",
  "front end"
]}
      label={"Design to code"}
      intro={"You have the design. I turn it into clean, responsive front-end code that your developers or your CMS can use."}
      waText={"Hi Saravan, I have a design to turn into HTML"}
      items={[
  {
    "title": "Responsive pages",
    "desc": "Desktop, tablet and phone layouts built from your Figma or XD files.",
    "tag": "HTML & CSS"
  },
  {
    "title": "Interactions",
    "desc": "Menus, sliders, forms and scroll animation in JavaScript.",
    "tag": "JavaScript"
  },
  {
    "title": "React and Next.js",
    "desc": "Components for projects that need an app front end.",
    "tag": "React"
  },
  {
    "title": "Ready to plug in",
    "desc": "Markup organised so it can go into Shopify, WordPress or your own stack.",
    "tag": "Handoff"
  }
]}
      workLabel={"Example work"}
      work={[
  {
    "title": "Taproots",
    "desc": "Custom storefront UI.",
    "tag": "Visit site",
    "url": "https://taprootsva.com/"
  },
  {
    "title": "Mutuals",
    "desc": "Custom UI built with a page builder.",
    "tag": "Visit site",
    "url": "https://mutuals.co.in/"
  }
]}
      faqTitle={"Design to HTML questions"}
      faq={[
  {
    "id": 1,
    "title": "What do you need from me?",
    "content": "The design files, fonts and images, and notes on how anything interactive should behave."
  },
  {
    "id": 2,
    "title": "Will it match the design?",
    "content": "I build to your files and we review it on real screen sizes before handover."
  },
  {
    "id": 3,
    "title": "Do you work for agencies?",
    "content": "Yes, under your brand and with an NDA if you need one."
  }
]}
    />
  );
}
