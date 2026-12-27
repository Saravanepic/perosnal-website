import Link from "next/link";
import WaterCards from "@/components/WaterCards";
import Marquee from "react-fast-marquee";

const shopifyprojectsData = [
  {
    id: 0,
    name: "Taproots",
    tag:"Shopify | Custom UI",
    url:"https://taprootsva.com/",
  },
  {
    id: 1,
    name: "Atal The Label",
    tag:"Shopify | Theme Based",
    url:"https://atalthelabel.com",
  },
  {
    id: 2,
    name: "Athletedge",
    tag:"Shopify | Theme Based",
    url:"https://athletedge.in/",
  },
  {
    id: 3,
    name: "The Roasters Pack",
    tag:"Shopify | Custom Quiz App",
    url:"https://theroasterspack.com/",
  },
  {
    id: 4,
    name: "Banogs",
    tag:"Shopify | Custom UI",
    url:"https://bangos.com/",
  },
  {
    id: 5,
    name: "Keika Naturals",
    tag:"Shopify | Custom UI",
    url:"https://keikanaturals.com/",
  },
  {
    id: 6,
    name: "Castle Beds",
    tag:"Shopify | Custom UI",
    url:"https://castlebeds.com/",
  },
  {
    id: 7,
    name: "Cherri Cafe",
    tag:"Shopify | Custom UI",
    url:"https://shop.cherricafe.com/",
  },
  {
    id: 8,
    name: "Charm N Cherish",
    tag:"Shopify | Custom UI",
    url:"https://www.charmncherish.com/",
  },
  {
    id: 9,
    name: "Dosamigas",
    tag:"Shopify | Custom UI",
    url:"https://dosamigas.com/",
  },
  {
    id: 10,
    name: "Sip & Tipple",
    tag:"Shopify | Custom UI",
    url:"https://sipandtipple.com/",
  },
  {
    id: 11,
    name: "VR Labs",
    tag:"Shopify | Custom UI",
    url:"https://www.vrblabs.com/",
  },
  {
    id: 12,
    name: "Lamiglas",
    tag:"Shopify | Custom UI",
    url:"https://www.lamiglas.com/",
  },
  {
    id: 13,
    name: "HFO",
    tag:"Shopify | Custom UI",
    url:"https://www.hempfactoryoutlet.com/",
  },
  {
    id: 14,
    name: "Yuyo Botanics",
    tag:"Shopify | Custom UI",
    url:"https://www.yuyobotanics.com/",
  },
  {
    id: 15,
    name: "djbravo47",
    tag:"Shopify | Theme Based",
    url:"https://www.djb47.com/",
  },
  {
    id: 16,
    name: "Soul Sings",
    tag:"Shopify | Theme Based",
    url:"https://soulslings.com/",
  },
  {
    id: 17,
    name: "Fabpad",
    tag:"Shopify | Theme Based",
    url:"https://fabpad.in/",
  },
  {
    id: 18,
    name: "DADio",
    tag:"Shopify | Theme Based",
    url:"https://dadio.com/",
  },
  {
    id: 19,
    name: "Wildgoose coffee",
    tag:"Shopify | Custom UI",
    url:"https://www.wildgoosecoffee.com/",
  },
  {
    id: 20,
    name: "MAGA",
    tag:"Shopify | Custom UI",
    url:"https://maga.com/",
  },
  {
    id: 21,
    name: "Louloucup",
    tag:"Shopify | Custom UI",
    url:"https://louloucup.com/",
  },
  {
    id: 22,
    name: "MIRESI",
    tag:"Shopify | Theme Based",
    url:"https://miresi.in/",
  },
  {
    id: 23,
    name: "ARTMATT",
    tag:"Shopify | Theme Based",
    url:"https://theartmatt.com/",
  },
  {
    id: 24,
    name: "Anarchy Label",
    tag:"Shopify | Theme Based",
    url:"https://www.anarchylabel.com/",
  },
  {
    id: 25,
    name: "TOH",
    tag:"Shopify | Custom UI",
    url:"https://theorbyhouse.com/",
  },
  {
    id: 26,
    name: "Antennassnow",
    tag:"Shopify | Custom UI",
    url:"https://antennassnow.myshopify.com",
  },
  {
    id: 27,
    name: "Poplarforest Nursery",
    tag:"Shopify | Custom UI",
    url:"https://poplarforestnursery.myshopify.com/",
  },
  {
    id: 28,
    name: "HOMAG India",
    tag:"Shopify",
    url:"https://indiashop.homag.com/",
  },
  {
    id: 29,
    name: "JC Bags",
    tag:"Shopify | Custom UI",
    url:"https://jcbags.com/",
  },
  {
    id: 30,
    name: "Pure Spring Nutrition",
    tag:"Shopify | Custom UI",
    url:"https://purespringnutrition.com/",
  },
  {
    id: 31,
    name: "ENVSN Festival",
    tag:"Shopify | Custom UI",
    url:"https://envsnfestival.com/",
  },
  {
    id: 32,
    name: "River Tree Skylights",
    tag:"Shopify | Custom UI",
    url:"https://rivertreeskylights.com/",
  },
  {
    id: 33,
    name: "Seavoir",
    tag:"Shopify | Custom UI",
    url:"https://seavoir.com/",
  },
  {
    id: 34,
    name: "Alive & Well",
    tag:"Shopify | Custom UI",
    url:"https://aliveandwellaustin.shop/",
  },
  {
    id: 35,
    name: "Blum by Teyonah",
    tag:"Shopify | Custom UI",
    url:"https://www.blumbyteyonah.com/",
  },
  {
    id: 36,
    name: "Westernways",
    tag:"Shopify | Custom UI",
    url:"https://westernways.com/",
  },
  {
    id: 37,
    name: "Nostrum Fashion",
    tag:"Shopify | Custom UI",
    url:"https://www.nostrumfashion.com/",
  },
  {
    id: 38,
    name: "Blues Coffee & Teaco",
    tag:"Shopify | Custom UI",
    url:"https://www.bluescoffeeandteaco.com/",
  },
  {
    id: 39,
    name: "Kosha",
    tag:"Shopify | New Changes and Support",
    url:"http://kosha.co/",
  },
  


];
const wordpressprojectsData = [
  {
    id: 0,
    name: "MUTUALS",
    tag:"Wordpress | Custom Ui | Builders",
    url:"https://mutuals.co.in/",
  },
  {
    id: 1,
    name: "315 Work Avenue",
    tag:"Wordpress | Custom Ui | Builders",
    url:"https://315workavenue.com/",
  },
  {
    id: 2,
    name: "Homely",
    tag:"Wordpress | Custom Ui | Builders",
    url:"https://orderhomely.in/",
  },
  {
    id: 3,
    name: "Laurus Bio",
    tag:"Wordpress | Custom Ui | Builders",
    url:"https://laurus.bio/",
  },
  {
    id: 4,
    name: "Brandenburg",
    tag:"Wordpress | Custom Development",
    url:"https://b-one.com/",
  },
  {
    id: 5,
    name: "ACEXMEDIA",
    tag:"Wordpress | Builders",
    url:"https://acexmedia.com/",
  },
  {
    id: 6,
    name: "PHLUSH",
    tag:"Wordpress | Builders",
    url:"https://www.phlush.org/",
  },
  {
    id: 7,
    name: "Rem Capital",
    tag:"Wordpress | Custom Development",
    url:"https://remcapital.com/",
  },
  {
    id: 8,
    name: "Holdfolio",
    tag:"Wordpress | Custom Development",
    url:"https://holdfolio.com/",
  },
  {
    id: 9,
    name: "GHS",
    tag:"Wordpress | Custom Development",
    url:"https://grouphealthsolutions.com/",
  },
  {
    id: 10,
    name: "JMR Sporting",
    tag:"Wordpress | Custom Development | Support Works",
    url:"https://jmrsporting.com/",
  },
  {
    id: 11,
    name: "JMR Infotech",
    tag:"Wordpress | Custom Development | Support Works",
    url:"https://jmrinfotech.com/",
  },
  {
    id: 12,
    name: "Kraken Sports",
    tag:"Wordpress | Woo Commerce",
    url:"https://krakensports.ca/",
  },
  {
    id: 13,
    name: "Brilliant Prep",
    tag:"Wordpress ",
    url:"https://brilliantprep.com/",
  },
  {
    id: 14,
    name: "ZR-DKA",
    tag:"Wordpress | Support ",
    url:"https://zr-dka.com/",
  },
  {
    id: 15,
    name: "Asto Mumbai",
    tag:"Wordpress | Support ",
    url:"https://astomumbai.co.in/",
  },
  {
    id: 16,
    name: "Blackbelt Realestate",
    tag:"Wordpress | Portfolio Website",
    url:"https://blackbelt-realestate.com/",
  },

]
const otherprojectsData = [
  {
    id: 0,
    name: "Bath Story",
    tag:"Shopify | Support Works",
    url:"https://bathstory.in/",
  },
  {
    id: 1,
    name: "Travel Earth",
    tag:"FIGMA Design | Development Mentorship",
    url:"https://travel.earth/",
  },
  {
    id: 2,
    name: "Beyond Food Bars",
    tag:"Dukaan | Support",
    url:"https://beyondfoodbars.com/",
  },
  {
    id: 3,
    name: "Ranadey",
    tag:"Angular | Collaboration",
    url:"https://ranadey.com/",
  },
  {
    id: 4,
    name: "Upstreet",
    tag:"HTML",
    url:"https://upstreet.in/",
  },
  {
    id: 5,
    name: "GS Canna",
    tag:"HTML",
    url:"https://gscanna.com/",
  },
  {
    id: 6,
    name: "EME",
    tag:"Shopify | Support Works",
    url:"https://espresso-experts.com/",
  },
  {
    id: 7,
    name: "Hafsaad",
    tag:"Shopify | Support Works",
    url:"https://hafsaad.com/",
  },
  {
    id: 8,
    name: "I Support LGBT",
    tag:"Shopify | Support Works",
    url:"https://isupportlgbt.org/",
  },
  {
    id: 9,
    name: "Luminesy",
    tag:"Shopify | Support Works",
    url:"https://luminesy.com/",
  },
  {
    id: 10,
    name: "Goldengate Beds",
    tag:"Shopify | Support Works",
    url:"https://goldengatebeds.com/",
  },
  {
    id: 11,
    name: "Soulslings Singapore",
    tag:"Shopify | Support Works",
    url:"https://soulslingssg.com/",
  },
  {
    id: 12,
    name: "Brasini Swimwear",
    tag:"Shopify | Support Works",
    url:"https://brasiniswimwear.com/",
  },
  {
    id: 13,
    name: "Hype Flags",
    tag:"Shopify | Support Works",
    url:"https://hypeflags.com/",
  },
  {
    id: 14,
    name: "Cynthia Desser",
    tag:"Shopify | Support Works",
    url:"https://cynthiadesser.com/",
  },
  {
    id: 15,
    name: "HAFSAAD",
    tag:"Shopify | Support Works",
    url:"https://hafsaad.com/",
  },

]



const Portfolio = ({ noTitle = false }) => {
  return (
    <div className="nicolas_sm_section" id="portfolio">
      <div className="nicolas_sm_portfolio">
        <WaterCards />
        <div className="nicolas_sm_extra_title">
          {!noTitle && (
            <div className="container">
              <div className="projects">
                <span>04 // let me show you</span>
                <Link href="portfolio">(( project all ))</Link>
              </div>
            </div>
          )}
          <Marquee className="title marquee">
            <div className="wrap">
              <div>
                <h3>Recent</h3>
              </div>
              <div>
                <h3 className="stroke_text_bolder">Work</h3>
              </div>
              <div>
                <h3>Recent</h3>
              </div>
              <div>
                <h3 className="stroke_text_bolder">Work</h3>
              </div>
              <div>
                <h3>Recent</h3>
              </div>
              <div>
                <h3 className="stroke_text_bolder">Work</h3>
              </div>
              <div>
                <h3>Recent</h3>
              </div>
              <div>
                <h3 className="stroke_text_bolder">Work</h3>
              </div>
            </div>
          </Marquee>
        </div>
        <div className="container">
          <div className="portfolio_in portfolio_custom">
            <ul>
                 <li>
                <div className="list_inner">
                  <div className="image">
                    <img src="img/portfolio/insti.webp" alt="Shop Insti website screenshot" />
                  </div>
                  <div className="title_holder">
                    <div className="left">
                    <span className="tag">Shopify Website</span>
                      <h3>
                          Shop Insti
                      </h3>
                    </div>
                    <div className="right">
                      <Link href="https://insti-shop.myshopify.com//" target="_blank" aria-label="Visit Shop Insti" rel="noopener noreferrer">
                        <img
                          className="sm_svg"
                          src="img/svg/down_arrow.svg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </li> 
               <li>
                <div className="list_inner">
                  <div className="image">
                    <img src="img/portfolio/ettetete.webp" alt="Ettetete website screenshot" />
                  </div>
                  <div className="title_holder">
                    <div className="left">
                    <span className="tag">Shopify Website</span>
                      <h3>
                          Ettetete
                      </h3>
                    </div>
                    <div className="right">
                      <Link href="https://ettetete.com/" target="_blank" aria-label="Visit Ettetete" rel="noopener noreferrer">
                        <img
                          className="sm_svg"
                          src="img/svg/down_arrow.svg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <div className="list_inner">
                  <div className="image">
                    <img src="img/portfolio/mightylucky.webp" alt="Mighty Lucky website screenshot" />
                  </div>
                  <div className="title_holder">
                    <div className="left">
                    <span className="tag">Shopify Website</span>
                      <h3>
                          Mighty Lucky
                      </h3>
                    </div>
                    <div className="right">
                      <Link href="https://mighty-lucky.com/" target="_blank" aria-label="Visit Mighty Lucky" rel="noopener noreferrer">
                        <img
                          className="sm_svg"
                          src="img/svg/down_arrow.svg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>  
              <li>
                <div className="list_inner">
                  <div className="image">
                    <img src="img/portfolio/u-teal.webp" alt="U-Teal website screenshot" />
                  </div>
                  <div className="title_holder">
                    <div className="left">
                    <span className="tag">Wordpress Website</span>
                      <h3>
                          U-Teal
                      </h3>
                    </div>
                    <div className="right">
                      <Link href="https://u-teal.com/" target="_blank" aria-label="Visit U-Teal" rel="noopener noreferrer">
                        <img
                          className="sm_svg"
                          src="img/svg/down_arrow.svg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
               {/* <li>
                <div className="list_inner">
                  <div className="image">
                    <img src="img/portfolio/ojjsea.webp" alt="Ojjsea website screenshot" />
                  </div>
                  <div className="title_holder">
                    <div className="left">
                    <span className="tag">Shopify Website</span>
                      <h3>
                          Ojjsea
                      </h3>
                    </div>
                    <div className="right">
                      <Link href="https://ojjsea.myshopify.com/" target="_blank" aria-label="Visit Ojjsea" rel="noopener noreferrer">
                        <img
                          className="sm_svg"
                          src="img/svg/down_arrow.svg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </li> */}
              <li>
                <div className="list_inner">
                  <div className="image">
                    <img src="img/portfolio/wtn.webp" alt="WeartoNext website screenshot" />
                  </div>
                  <div className="title_holder">
                    <div className="left">
                    <span className="tag">Shopify Website</span>
                      <h3>
                          WeartoNext
                      </h3>
                    </div>
                    <div className="right">
                      <Link href="https://weartonext.in/" target="_blank" aria-label="Visit WeartoNext" rel="noopener noreferrer">
                        <img
                          className="sm_svg"
                          src="img/svg/down_arrow.svg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
             
            <li>
                <div className="list_inner">
                  <div className="image">
                    <img src="img/portfolio/taproots.webp" alt="Taproots website screenshot" />
                  </div>
                  <div className="title_holder">
                    <div className="left">
                    <span className="tag">Shopify Website</span>
                      <h3>
                          Taproots
                      </h3>
                    </div>
                    <div className="right">
                      <Link href="https://taprootsva.com/" target="_blank" aria-label="Visit Taproots" rel="noopener noreferrer">
                        <img
                          className="sm_svg"
                          src="img/svg/down_arrow.svg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
                 <li>
                <div className="list_inner">
                  <div className="image">
                    <img src="img/portfolio/ENVSN.webp" alt="ENVSN website screenshot" />
                  </div>
                  <div className="title_holder">
                    <div className="left">
                    <span className="tag">Shopify Website</span>
                      <h3>
                          ENVSN
                      </h3>
                    </div>
                    <div className="right">
                      <Link href="https://envsnfestival.com/" target="_blank" aria-label="Visit ENVSN" rel="noopener noreferrer">
                        <img
                          className="sm_svg"
                          src="img/svg/down_arrow.svg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <div className="list_inner">
                  <div className="image">
                    <img src="img/portfolio/TWN.webp" alt="TWN website screenshot" />
                  </div>
                  <div className="title_holder">
                    <div className="left">
                    <span className="tag">Shopify Website</span>
                      <h3>
                          TWN
                      </h3>
                    </div>
                    <div className="right">
                      <Link href="https://twn-shop-store.myshopify.com/" target="_blank" aria-label="Visit TWN" rel="noopener noreferrer">
                        <img
                          className="sm_svg"
                          src="img/svg/down_arrow.svg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
                <li>
                <div className="list_inner">
                  <div className="image">
                    <img src="img/portfolio/EG.webp" alt="Enter Gallery website screenshot" />
                  </div>
                  <div className="title_holder">
                    <div className="left">
                      <span className="tag">Shopify Website</span>
                      <h3>
                          Enter Gallery
                      </h3>
                    </div>
                    <div className="right">
                    <Link href="https://entergallery.com/" target="_blank" aria-label="Visit Enter Gallery" rel="noopener noreferrer">
                        <img
                          className="sm_svg"
                          src="img/svg/down_arrow.svg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
              {/* <li>
                <div className="list_inner">
                  <div className="image">
                    <img src="img/portfolio/mutual.webp" alt="amutualspace website screenshot" />
                  </div>
                  <div className="title_holder">
                    <div className="left">
                    <span className="tag">Wordpress Website</span>
                      <h3>
                        amutualspace
                      </h3>
                    </div>
                    <div className="right">
                      <Link href="https://mutuals.co.in/" target="_blank" aria-label="Visit amutualspace" rel="noopener noreferrer">
                        <img
                          className="sm_svg"
                          src="img/svg/down_arrow.svg"
                          alt=""
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </li> */}
           

              
             
            </ul>
          </div>

          <div className="shopify_projects">
            <h2>Shopify <span className="underline">Projects</span></h2>
           
            <ul className="shopify_projects_wrapper">
            {shopifyprojectsData.map((item) =>(
                <li key={item.id}>
                  <div className="project_name">{item.name}</div>
                    <div className="project_type">
                      <span className="tag">{item.tag}</span>
                    </div>
                    <div className="project_link">
                      <Link href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${item.name}`}>
                            <img
                              className="sm_svg"
                              src="img/svg/down_arrow.svg"
                              alt={item.name}
                            />
                      </Link>
                    </div>
                  
                </li>
              )    
            )}
              {/* <li>
                <div className="project_name">Atal The Label</div>
                <div className="project_type">
                  <span className="tag">Shopify Website</span>
                </div>
                <div className="project_link">
                  <Link href="https://atalthelabel.com/" target="_blank">
                        <img
                          className="sm_svg"
                          src="img/svg/down_arrow.svg"
                          alt=""
                        />
                  </Link>
                </div>
              </li> */}

              
            </ul>
          </div>

          <div className="shopify_projects">
            <h2>Wordpress <span className="underline">Projects</span></h2>
           
            <ul className="shopify_projects_wrapper">
            {wordpressprojectsData.map((item) =>(
                <li key={item.id}>
                  <div className="project_name">{item.name}</div>
                    <div className="project_type">
                      <span className="tag">{item.tag}</span>
                    </div>
                    <div className="project_link">
                      <Link href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${item.name}`}>
                            <img
                              className="sm_svg"
                              src="img/svg/down_arrow.svg"
                              alt={item.name}
                            />
                      </Link>
                    </div>
                  
                </li>
              )    
            )}
            </ul>
          </div>

          <div className="shopify_projects">
            <h2>Support <span className="underline">Projects</span></h2>
           
            <ul className="shopify_projects_wrapper">
            {otherprojectsData.map((item) =>(
                <li key={item.id}>
                  <div className="project_name">{item.name}</div>
                    <div className="project_type">
                      <span className="tag">{item.tag}</span>
                    </div>
                    <div className="project_link">
                      <Link href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${item.name}`}>
                            <img
                              className="sm_svg"
                              src="img/svg/down_arrow.svg"
                              alt={item.name}
                            />
                      </Link>
                    </div>
                  
                </li>
              )    
            )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Portfolio;
