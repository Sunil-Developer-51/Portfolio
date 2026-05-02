import { motion } from "framer-motion";
import { FaShopify, FaCode, FaDatabase, FaTools, FaTint } from "react-icons/fa";
import { SiNodedotjs } from "react-icons/si";

const skills = [
  {
    title: "Shopify",
    desc: "Theme Development, App Development, Store Optimization,Custom app Development, Polaris, Shopify CLI, AppBridge, Webhooks, Shopify Apis, Shopify Plus",
    icon: FaShopify,
  },
  {
    title: "Liquid",
    desc: "Liquid Templates, Sections, Snippets, Custom Filters",
    icon: FaTint,
  },
  {
    title: "Frontend",
    desc: "HTML, CSS, JavaScript, Tailwind CSS, Responsive UI",
    icon: FaCode,
  },
  {
    title: "Backend",
    desc: "Node.js, Express.js, REST APIs, GraphQL, Authentication",
    icon: SiNodedotjs,
  },
  {
    title: "Databases",
    desc: "MongoDB, MySQL, Data Modeling, Query Optimization",
    icon: FaDatabase,
  },
  {
    title: "Tools",
    desc: "Git, GitHub, VS Code, Postman, Figma, Shopify CLI",
    icon: FaTools,
  },
];

export default function Skills() {
  return (
    <section className="px-10 py-24 lg:px-20">
      <motion.div
        className="mb-12 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">My Expertise</p>
        <h2 className="mt-4 text-4xl font-semibold text-white">Skills & <span className="text-cyan-300">Technologies</span></h2>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={skill.title}
              className="group overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-[0_25px_80px_-45px_rgba(59,130,246,0.9)] transition hover:-translate-y-1 hover:border-purple-400/40"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-purple-500/10 text-3xl text-cyan-300 transition group-hover:bg-purple-500/20">
                <Icon />
              </div>
              <h3 className="text-2xl font-semibold text-white">{skill.title}</h3>
              <p className="mt-4 leading-7 text-gray-300">{skill.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}