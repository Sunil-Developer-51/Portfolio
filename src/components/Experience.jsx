import { motion } from "framer-motion";

const experiences = [
  {
    year: "2025 - Present",
    role: "Software Engineer (Shopify Apps)",
    company: "Ace Infoway PVT LTD, Ahmedabad",
    bullets: [
      "Built scalable backend APIs using Node.js, Express.js, and Shopify Admin/Storefront APIs for high-performance Shopify apps.",
      "Implemented full Shopify OAuth flows with secure session handling, token management, and embedded app authentication.",
      "Developed reusable services for webhooks, billing, metafields, products, orders, and third-party integrations.",
      "Created responsive frontend interfaces using Shopify Polaris and integrated App Bridge for seamless embedded app UX.",
      "Delivered end-to-end full-stack features by designing Polaris UI, connecting APIs, and optimizing data flow.",
      "Improved backend performance through caching, query optimization, queue workers, and rate-limit strategies.",
      "Wrote clean, modular, testable code and collaborated with cross-functional teams to enhance feature delivery.",
      "Ensured app reliability with robust webhook processing, background jobs, and event-driven architecture.",
      "Contributed to CI/CD pipelines, improving deployment speed and reducing release-time failures.",
    ],
  },
  {
    year: "2021 - 2024",
    role: "Sr.Shopify Developer",
    company: "ITGeeks Technologies PVT LTD, Dewas",
    bullets: [
      "Built and customized responsive Shopify themes using Liquid, HTML, CSS, and JavaScript, ensuring visual consistency and brand alignment.",
      "Developed custom storefront features such as product bundles, upsell modules, and dynamic cart functionality using the Shopify Storefront API.",
      "Integrated a variety of third-party APIs including payment gateways, analytics tools, and marketing platforms.", 
      "Enhanced user experience and conversion rates by creating custom theme components and metafield-driven sections.",
      "Improved site performance and SEO through code optimization and best practices in Liquid.",
      "Collaborated within an agile team to document, test, and troubleshoot features, translating UI/UX requirements into scalable theme implementations"    ],
  },
];

export default function Experience() {
  return (
    <section className="px-10 py-24 lg:px-20">
      <motion.div
        className="mx-auto mb-12 max-w-3xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">My Journey</p>
        <h2 className="mt-4 text-4xl font-semibold text-white">Work Experience</h2>
        <p className="mx-auto mt-4 max-w-2xl text-gray-400">
          A timeline of my Shopify and frontend development experience, featuring full-stack work, performance improvements, and polished storefront solutions.
        </p>
      </motion.div>

      <div className="grid gap-10 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div className="space-y-8">
          <motion.div
            className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-[0_35px_120px_-75px_rgba(59,130,246,0.9)]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm uppercase tracking-[0.4em] text-cyan-300">
              Timeline
            </span>
            <h3 className="mt-6 text-3xl font-semibold text-white">Progress through experience</h3>
            <p className="mt-4 text-gray-400 leading-7">
              Each role strengthened my Shopify expertise, helping me deliver faster store builds, cleaner Liquid integrations, and smoother checkout experiences.
            </p>
          </motion.div>

          <div className="space-y-4 rounded-[32px] border border-white/10 bg-[#08121f]/80 p-6 shadow-[0_35px_120px_-75px_rgba(59,130,246,0.9)]">
            {experiences.map((item, index) => (
              <motion.div
                key={item.year}
                className="flex items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-5"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="mt-1 flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-400 text-sm font-semibold text-black">
                  {index + 1}
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">{item.year}</p>
                  <h4 className="mt-3 text-xl font-semibold text-white">{item.role}</h4>
                  <p className="mt-1 text-gray-300">{item.company}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-10 top-6 h-full w-px bg-gradient-to-b from-cyan-400/80 to-transparent" />
          <div className="space-y-10 pl-20">
            {experiences.map((item, index) => (
              <motion.div
                key={item.year}
                className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-8 shadow-[0_35px_120px_-75px_rgba(59,130,246,0.9)]"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                viewport={{ once: true }}
              >
                <div className="absolute -left-10 top-8 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-400 text-base font-semibold text-black shadow-lg shadow-cyan-500/20">
                  {index + 1}
                </div>
                <p className="text-sm uppercase tracking-[0.35em] text-purple-300">{item.year}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{item.role}</h3>
                <p className="mt-2 text-gray-300">{item.company}</p>
                <ul className="mt-5 space-y-3 text-gray-300">
                  {item.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}