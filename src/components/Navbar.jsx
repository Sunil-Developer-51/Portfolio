import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", target: "hero" },
  { label: "About", target: "about" },
  { label: "Skills", target: "skills" },
  { label: "Experience", target: "experience" },
  { label: "Projects", target: "projects" },
  { label: "Contact", target: "contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");

  const handleNavigation = (target) => {
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start", inline: "nearest" });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      let current = "hero";

      navItems.forEach((item) => {
        const section = document.getElementById(item.target);
        if (section) {
          const offset = section.offsetTop - 120;
          if (scrollY >= offset) {
            current = item.target;
          }
        }
      });

      setActiveSection(current);
    };

    // Add smooth scroll behavior to html
    document.documentElement.style.scrollBehavior = "smooth";

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div
      className="fixed top-0 z-50 mx-auto flex w-full max-w-[1600px] items-center justify-between px-10 py-4"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="glass flex items-center gap-3 rounded-full border-white/10 px-5 py-3 shadow-[0_25px_60px_-40px_rgba(0,0,0,0.6)]">
        <a href="#hero" className="text-xl font-semibold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Sunil.dev
        </a>
      </div>

      <div className="hidden items-center gap-8 text-gray-300 md:flex">
        {navItems.map((item) => (
          <button
            key={item.label}
            onClick={() => handleNavigation(item.target)}
            className={`text-sm font-medium transition ${
              activeSection === item.target
                ? "text-purple-400 border-b-2 border-purple-400 pb-1"
                : "text-gray-300 hover:text-purple-400"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <button
        onClick={() => handleNavigation("contact")}
        className="hidden rounded-full border border-purple-400 px-5 py-2 text-sm text-white transition hover:bg-purple-500/20 md:inline-flex"
      >
        Let&apos;s Talk
      </button>
    </motion.div>
  );
}