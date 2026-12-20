import { pageMeta } from "@/utility/seo";

export const metadata = pageMeta({
  title: "Shopify Portfolio — 100+ Stores & Web Projects",
  description:
    "Selected Shopify, WordPress and custom web projects built by Saravan for D2C brands and agencies across the US, UK, Europe, Australia and India.",
  path: "/portfolio",
});

export default function Layout({ children }) {
  return children;
}
