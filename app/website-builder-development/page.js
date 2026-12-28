import ServiceLanding from "@/components/ServiceLanding";
import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Page Builder Website Development",
  description: "Websites built with page builders, so your team can edit pages without code. Custom design, mobile-friendly, by a freelance developer.",
  path: "/website-builder-development",
});

export default function Page() {
  return (
    <ServiceLanding
      path="/website-builder-development"
      name={"Website development with page builders"}
      heading={[
  "Website builder",
  "development"
]}
      label={"Sites you can edit yourself"}
      intro={"For teams that want to change text, images and layouts themselves. I build the site in a page builder and add custom code only where the builder can't do the job."}
      waText={"Hi Saravan, I need a website built with a page builder"}
      items={[
  {
    "title": "Business websites",
    "desc": "Home, service, about and contact pages that work on phones.",
    "tag": "Build"
  },
  {
    "title": "Editable layouts",
    "desc": "Reusable sections your team can copy and change.",
    "tag": "Editing"
  },
  {
    "title": "Custom touches",
    "desc": "CSS or JavaScript where the builder's blocks fall short.",
    "tag": "Custom"
  },
  {
    "title": "Fixes and speed",
    "desc": "Cleaning up a builder site that has become slow or hard to edit.",
    "tag": "Support"
  }
]}
      workLabel={"Example work"}
      work={[
  {
    "title": "Laurus Bio",
    "desc": "Custom UI built with a page builder.",
    "tag": "Visit site",
    "url": "https://laurus.bio/"
  },
  {
    "title": "Mutuals",
    "desc": "Custom UI built with a page builder.",
    "tag": "Visit site",
    "url": "https://mutuals.co.in/"
  }
]}
      faqTitle={"Page builder questions"}
      faq={[
  {
    "id": 1,
    "title": "Can I edit the site after you hand it over?",
    "content": "Yes. That is the main reason to use a builder."
  },
  {
    "id": 2,
    "title": "Which builder should I use?",
    "content": "It depends on where your site runs and who will edit it. Tell me what you have and I'll recommend one."
  },
  {
    "id": 3,
    "title": "How is it priced?",
    "content": "A fixed quote once I know the number of pages and features."
  }
]}
    />
  );
}
