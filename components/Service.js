import Link from "next/link";

// One list for all service pages: each title links to its main page, related pages sit under it
const services = [
  {
    number: "I", title: "Shopify Website Development", href: "/shopify-theme-development",
    desc: "Store builds, theme work and everything that helps a Shopify store sell.",
    related: [
      ["Theme development", "/shopify-theme-development"], ["Liquid", "/shopify-liquid-development"], ["Shopify Plus", "/shopify-plus-developer"],
      ["CRO", "/shopify-cro-optimization"], ["Speed", "/shopify-speed-optimization"], ["Migration", "/shopify-migration"],
      ["AI-ready audit", "/shopify-ai-readiness-audit"], ["What it costs", "/shopify-developer-cost"], ["Bangalore", "/shopify-developer-bangalore"], ["India", "/shopify-developer-india"],
    ],
  },
  {
    number: "II", title: "Wordpress Website Development", href: "/wordpress-developer-india",
    desc: "WordPress websites, WooCommerce stores and support.",
    related: [["WordPress and WooCommerce", "/wordpress-developer-india"], ["For agencies", "/white-label-wordpress-developer"]],
  },
  {
    number: "III", title: "Website Development (via builders)", href: "/website-builder-development",
    desc: "Sites your team can edit without code.",
    related: [["Page builder websites", "/website-builder-development"]],
  },
  {
    number: "IV", title: "Front End (Design to HTML)", href: "/figma-to-html-development",
    desc: "Responsive front-end code from your design files.",
    related: [["Figma to HTML", "/figma-to-html-development"]],
  },
  {
    number: "V", title: "Custom App / JS Solutions", href: "/custom-web-app-development",
    desc: "Web apps, integrations and features your platform lacks.",
    related: [["Custom apps and JavaScript", "/custom-web-app-development"], ["Shopify app case study", "/shopify-app-development"]],
  },
];

const Service = ({ title = "My services", sectionNumber = "03", servicePage = false }) => {
  return (
    <div className="nicolas_sm_section" id="service">
      <div className={`nicolas_sm_service${servicePage ? " servicepage" : ""}`}>
        <div className="container">
          <div className="service_in">
            <div className="nicolas_sm_main_title">
              <div className="left">
                <span>
                  {sectionNumber} // {title}
                </span>
              </div>
              <div className="center">
                {/* <p>
                Building Loyal Audiences through User-Centric Design and Uncompromising Excellence
                </p> */}
                <p>
                  Crafting Digital Experiences That Build Loyal Audiences—Where User-Centric Design Meets Uncompromising Performance.
                </p>
              </div>
              <div className="right">
                {!servicePage && <Link href="/service">(( All Services ))</Link>}
              </div>
            </div>
            <div className="extra_container">
              <div className="nicolas_sm_interactive_list">
                <div className="interactive_list_inner">
                  <ul>
                    {services.map((item) => (
                      <li key={item.href}>
                        <div className="list_inner">
                          <span className="number">{item.number}</span>
                          <h3 className="title"><Link href={item.href}>{item.title}</Link></h3>
                          <p className="desc">{item.desc}</p>
                          <p className="related">
                            {item.related.filter(([, href]) => href !== item.href).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="movingbox">
                    <div className="space" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Service;
