import CopyEmail from "@/components/CopyEmail";

const Hero = () => {
  return (
    <div className="nicolas_sm_section" id="home">
      <div className="nicolas_sm_hero">
        <div className="container">
          <div className="hero_text">
            <div className="left">
              <h3 className="stroke_text hero-blur-in" style={{ "--d": "0s" }}>Hi there! 👋</h3>
              <h1 className="hero-blur-in" style={{ "--d": "0.15s" }}>
                Freelance Shopify Developer
                <span className="stroke_text"> in Bangalore, India</span>
              </h1>
              <p className="hero-intro hero-blur-in" style={{ "--d": "0.3s" }}>
                <span className="inline_text">
                  I'm Saravan
                  <span className="arrow">
                    <div className="wings">
                      <div className="wing">
                        <span className="up" />
                      </div>
                      <div className="wing">
                        <span className="down" />
                      </div>
                    </div>
                  </span>
                </span>
              </p>
              <p className="hero-proof hero-blur-in" style={{ "--d": "0.4s" }}>
                Shopify Plus, CRO &amp; agency partner · 100+ builds · 8+ years
              </p>
              <p className="hero-book hero-blur-in" style={{ "--d": "0.45s" }}>
                <a href="https://calendly.com/saravan1996-krishna/15min" target="_blank" rel="noopener noreferrer">Book a 15-minute call</a>
              </p>
            </div>
          </div>
          <div className="hero_scroll_title">
            <span>
              01 // 05 - scroll{" "}
              <img
                className="sm_svg bounce"
                src="img/svg/down_arrow.svg"
                alt=""
              />
            </span>
          </div>
          <div className="overlay_el">
            <div className="overlay_bg" />
            <div className="overlay_content">
              <div className="hero_info_area">
                <div className="left">
                  <div className="info_list">
                    <img src="img/hero/shape.png" alt="shape" />
                    <h3>About me</h3>
                    <p>
                      I'm a <b><a href="/shopify-developer-india" style={{ color: "inherit", textDecoration: "none" }}>Shopify specialist and freelance web developer</a></b> with 8+ years of experience.
                      I build fast, conversion-focused stores and websites for agencies and brands, bridging design and code.
                    </p>
                  </div>
                  <div className="info_list">
                    <img src="img/hero/shape.png" alt="shape" />
                    <h3>What I do</h3>
                    <p>
                    <b>Shopify stores that look great and sell.</b>
                    <br/>Custom Shopify themes / Shopify CRO / Shopify apps &amp; integrations, plus WordPress, WooCommerce and React / Next.js builds.
                    </p>
                  </div>
                </div>
                <div className="center">
                  <span>
                    <img src="img/hero/Hero.webp" alt="Saravan, freelance Shopify and web developer" fetchPriority="high" />
                  </span>
                </div>
                <div className="right">
                  <div className="info_list">
                    <img src="img/hero/shape.png" alt="shape" />
                    <h3>Contact me</h3>
                    <p>
                      Email <CopyEmail />
                      <br /><br />
                      Phone Number<br/> <a href="https://wa.me/919494962048?text=Hello, I am reaching out for some work to be done" target="_blank" rel="noopener noreferrer">+91 94949 62048</a>
                    </p>
                  </div>
                  <div className="info_list">
                    <img src="img/hero/shape.png" alt="shape" />
                    <h3>Find Me</h3>
                    <ul className="social">
                      {/* <li>
                        <a href="#">
                          <img
                            className="sm_svg"
                            src="img/svg/facebook.svg"
                            alt=""
                          />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <img
                            className="sm_svg"
                            src="img/svg/twitter.svg"
                            alt=""
                          />
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <img
                            className="sm_svg"
                            src="img/svg/instagram.svg"
                            alt=""
                          />
                        </a>
                      </li> */}
                      <li>
                        <a href="https://www.linkedin.com/in/saravana-krishna/" aria-label="Saravan on LinkedIn" target="_blank" rel="noopener noreferrer">
                          <img
                            className="sm_svg"
                            src="img/svg/linkedin.svg"
                            alt=""
                          />
                        </a>
                      </li>
                      {/* <li>
                        <a href="#">
                          <img
                            className="sm_svg"
                            src="img/svg/behance.svg"
                            alt=""
                          />
                        </a>
                      </li> */}
                    </ul>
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
export default Hero;
