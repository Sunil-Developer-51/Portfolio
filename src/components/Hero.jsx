
import { motion } from "framer-motion";
import { SiShopify, SiJavascript, SiReact, SiNodedotjs } from "react-icons/si";
import { FaCss3Alt, FaTint } from "react-icons/fa";
import heroImage from "../assets/hero.png";
import cvFile from "../assets/Shopify Resume  Sunil.pdf";

const techIcons = [
  { icon: SiShopify, label: "Shopify" },
  { icon: SiJavascript, label: "JavaScript" },
  { icon: SiReact, label: "React" },
  { icon: SiNodedotjs, label: "Node.js" },
  { icon: FaCss3Alt, label: "CSS" },
  { icon: FaTint, label: "Liquid" },
];

export default function Hero() {
  const handleScrollToProjects = () => {
    const projectsSection = document.getElementById("projects-section");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = cvFile;
    link.download = "Shopify Resume - Sunil.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="relative overflow-hidden px-10 pb-20 pt-28 lg:px-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.18),transparent_16%),radial-gradient(circle_at_80%_10%,rgba(34,211,238,0.14),transparent_18%)]" />
      <div className="absolute right-[-180px] top-24 h-[520px] w-[520px] rounded-full bg-purple-500/10 blur-3xl" />
      <div className="absolute left-[-180px] top-[30%] h-[420px] w-[420px] rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="absolute inset-0 ">
        <img
          src={heroImage}
          alt="Hero background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative inset-0 z-20 mx-auto flex max-w-[1400px] flex-col gap-16 lg:flex-row lg:items-center">
        <motion.div
          className="flex-1 max-w-2xl"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-white/5 px-4 py-3 text-sm text-gray-300 shadow-lg shadow-purple-500/10">
            <span>🚀</span> Available for new opportunities
          </span>

          <h1 className="text-5xl font-semibold leading-tight text-white md:text-6xl">
            Hi, I&apos;m <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">Sunil Yadav</span>
          </h1>

          <p className="mt-5 text-2xl font-semibold text-purple-300">Shopify Full Stack Developer</p>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-300 sm:text-lg">
            I build high-performance Shopify stores and custom apps with modern technologies and clean code.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button 
              onClick={handleScrollToProjects}
              className="rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 px-8 py-3 text-sm font-semibold text-black shadow-[0_20px_60px_-30px_rgba(56,189,248,0.75)] transition hover:scale-105"
            >
              View My Work
            </button>
            <button 
              onClick={handleDownloadCV}
              className="rounded-full border border-white/20 bg-white/5 px-8 py-3 text-sm text-white transition hover:bg-white/10"
            >
              Download CV
            </button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {techIcons.map(({ icon: Icon, label }, index) => (
              <div key={index} className="flex flex-col items-center gap-2 rounded-3xl border border-white/10 bg-white/5 p-4 text-center shadow-[0_20px_60px_-50px_rgba(59,130,246,0.9)] transition hover:-translate-y-1 hover:border-purple-400/40">
                <Icon className="text-2xl text-cyan-300" />
                <span className="text-[11px] uppercase tracking-[.24em] text-gray-300">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}