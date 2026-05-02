import { motion } from "framer-motion";
import { SiShopify, SiReact, SiNodedotjs, SiMongodb } from "react-icons/si";
import { FaTint } from "react-icons/fa";

const projects = [
  {
    title: "Hardwood Flooring eCommerce Website",
    desc: "Developed and analyzed a premium Shopify-based eCommerce website for a US-based hardwood flooring brand focused on sustainability and modern interior design. The website showcases engineered wood flooring, wall panels, and home décor products with a clean and natural UI",
    tags: ["Shopify", "Liquid", "JavaScript, figma to shopify"],
    type: "company",
    previewUrl: "https://www.fromtheforest.com/products/woodland-treasures",
    icon: SiShopify,
  },
  {
    title: "Luxury Engagement Ring Product Page",
    desc: "Designed and customized a high-converting Shopify product page for a premium jewelry brand. The focus was on creating a clean, elegant UI that highlights product quality while offering a seamless user experience for customization and purchase.",
    tags: ["Shopify", "Liquid", "AJAX ,javascript"],
    type: "Personal",
    previewUrl: "https://signaturejewelry.us/",
    icon: SiShopify,
  },
  {
    title: "Multiship App",
    desc: "Ship products to multiple addresses in one order. Ideal for gifting, bulk & corporate purchases.",
    tags: ["Shopify App","Node.js","Express", "Polaris", "Shopify API", "App Bridge", "OAuth"],
    type: "company",
    previewUrl: "",
    icon: SiNodedotjs,
  },
  {
    title: "Quick View",
    desc: "Qe Quick View & Announcement Bar: Elevate Your Store Engagement and Conversions",
    tags: ["Shopify App","Node.js","Express", "Polaris", "Shopify API", "App Bridge", "OAuth", "SQL"],
    type: "company",
    previewUrl: "",
    icon: SiNodedotjs,
  },
  {
    title: "Meal Prep Subscription Website",
    desc: "Developed and customized a Shopify-based subscription eCommerce website for a fitness meal prep brand. The platform is designed to help users maintain a healthy lifestyle by offering ready-to-eat, macro-balanced meals with a simple and convenient ordering process.",
    tags: ["Shopify", "Liquid", "JavaScript", "CSS", "Figma to Shopify"],   
    type: "company",
    previewUrl: "https://1percentfit.com/",
    icon: SiShopify,
  },
  {
    title: "Fitness eCommerce Website",  
    desc: "Developed and customized a high-performance Shopify eCommerce platform for a leading Australian supplement retailer. The website is designed to deliver a fast, scalable, and conversion-focused shopping experience for fitness enthusiasts.",
    tags: ["Shopify", "Liquid", "JavaScript", "CSS", "Figma to Shopify"],   
    type: "Company",
    previewUrl: "https://www.powerhousesupplements.com.au/ ",
    icon: SiShopify,  
  }
];

export default function Projects() {
  return (
    <section id="projects-section" className="px-10 py-24 lg:px-20">
      <motion.div
        className="mb-8 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Featured Work</p>
        <h2 className="mt-4 text-4xl font-semibold text-white">Projects</h2>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => {
          const Icon = project.icon;
          const typeLabel = project.type === "company" ? "Company" : "Personal";
          const typeGradient = project.type === "company" ? "from-blue-500 to-cyan-400" : "from-emerald-500 to-lime-400";
          return (
            <motion.div
              key={project.title}
              className="group overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-[0_25px_80px_-50px_rgba(59,130,246,0.9)] transition hover:-translate-y-1 hover:border-purple-400/40"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-400/10 text-2xl text-cyan-300">
                  <Icon />
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.25em] text-gray-300">
                  {project.tags[0]}
                </span>
              </div>
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <span className={`rounded-full bg-gradient-to-r ${typeGradient} px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-black`}>
                  {typeLabel}
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-gray-300">{project.desc}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white/5 px-3 py-1 text-xs text-gray-300 shadow-inner">
                    {tag}
                  </span>
                ))}
              </div>
              {project.previewUrl ? (
                <div className="mt-6 hidden">
                  <a
                    href={project.previewUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 px-5 py-2 text-sm font-semibold text-black transition hover:scale-[1.02]"
                  >
                    View Preview
                  </a>
                </div>
              ) : null}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-10 flex justify-center">
        <button className="rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 px-8 py-3 text-sm font-semibold text-black shadow-[0_20px_60px_-30px_rgba(59,130,246,0.9)] transition hover:scale-105">
          View All Projects
        </button>
      </div>
    </section>
  );
}