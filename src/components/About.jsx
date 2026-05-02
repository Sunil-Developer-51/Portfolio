import { motion } from "framer-motion";

const aboutSummary = `I am a Full-Stack Shopify & Web Developer with 4 years of experience delivering fast, scalable, and conversion-optimized eCommerce and web solutions. I specialize in the Shopify ecosystem, including custom/public app development, Liquid theme engineering, Polaris UI, and advanced storefront integrations. My stack includes React, Node.js, SQL, and performance optimization to improve site speed, SEO, and user experience. I build seamless digital experiences that align with brand goals and business growth.`;

const expertise = [
  "Shopify app and theme development",
  "Liquid, Polaris, Storefront & Admin APIs",
  "React, Node.js, SQL, performance tuning",
  "Conversion-focused UI and SEO optimization",
];

export default function About() {
  return (
    <section className="px-5 py-24 lg:px-20" id="about">
      <motion.div
        className="mx-auto max-w-5xl overflow-hidden rounded-[40px] border border-white/10 bg-[#06111f]/90 p-10 shadow-[0_35px_120px_-70px_rgba(59,130,246,0.9)]"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr] lg:items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">About Me</p>
            <h2 className="mt-4 text-4xl font-semibold text-white">Professional Summary</h2>
            <p className="mt-6 text-gray-300 leading-8">
              {aboutSummary}
            </p>
          </div>

          <div className="space-y-4 rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_-40px_rgba(0,0,0,0.6)]">
            <h3 className="text-xl font-semibold text-white">Core strengths</h3>
            <div className="grid gap-3">
              {expertise.map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-[#0c1724]/90 px-4 py-4 text-sm text-gray-300">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
