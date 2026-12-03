/* Change this to the business WhatsApp number: country code + number, no +, spaces or dashes. */
const TMUSIC_WHATSAPP_NUMBER = "918508408405";
const TMUSIC_SITE_ROOT = window.location.pathname.toLowerCase().includes("/pages/") ? "../" : "";
const TMUSIC_IMAGES = `${TMUSIC_SITE_ROOT}assests/image/`;

const SERVICES = [
  { id: "tv-ads", icon: "fa-solid fa-tv", name: "Local TV Channel Ads", short: "Put your message in front of local viewers with targeted television advertising.", from: "₹5,000", image: `${TMUSIC_IMAGES}local-chanels-ads.png`, includes: ["Channel slot planning", "Creative coordination", "Campaign scheduling", "Broadcast support"] },
  { id: "ad-van", icon: "fa-solid fa-truck", name: "Roadshow Advertising Van", short: "Take your brand across town with high-visibility mobile advertising.", from: "₹8,000", image: `${TMUSIC_IMAGES}road-show-van.png`, includes: ["Branded vehicle setup", "Route planning", "Driver coordination", "Daily activity updates"] },
  { id: "welcome-toy", icon: "fa-solid fa-flag", name: "Inflatable Brand Display", short: "Create a bold roadside brand welcome that gets people looking at your business.", from: "₹4,500", image: `${TMUSIC_IMAGES}hot-air-baloon-toy.webp`, includes: ["Inflatable display setup", "Brand placement support", "Setup and removal", "Location guidance"] },
  { id: "flex-printing", icon: "fa-solid fa-scroll", name: "Flex Printing", short: "Sharp flex printing for promotions, launches and high-impact local visibility.", from: "₹1,200", image: `${TMUSIC_IMAGES}flex-printing.jpg`, includes: ["Custom design support", "Premium flex material", "Multiple size options", "Finishing support"] },
  { id: "visiting-cards", icon: "fa-solid fa-address-card", name: "Visiting Card Printing", short: "Professional cards that make your brand memorable after every meeting.", from: "₹600", image: `${TMUSIC_IMAGES}visting-card.jpg`, includes: ["Layout assistance", "Premium card stocks", "Colour print options", "Bulk order support"] }
];

const PROJECTS = [
  { title: "Local TV Campaign", type: "Television", image: `${TMUSIC_IMAGES}local-chanels-ads.png` },
  { title: "Roadshow Van Campaign", type: "Mobile Advertising", image: `${TMUSIC_IMAGES}road-show-van.png` },
  { title: "Inflatable Brand Welcome", type: "Outdoor Advertising", image: `${TMUSIC_IMAGES}hot-air-baloon-toy.webp` },
  { title: "Promotional Flex Print", type: "Printing", image: `${TMUSIC_IMAGES}flex-printing.jpg` },
  { title: "Business Card Print", type: "Printing", image: `${TMUSIC_IMAGES}visting-card.jpg` }
];
