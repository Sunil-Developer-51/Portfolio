import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { HiLocationMarker } from "react-icons/hi";

export default function Contact() {
  return (
    <section className="px-10 py-24 lg:px-20">
      <div className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-[40px] border border-white/10 bg-white/5 p-8 shadow-[0_40px_120px_-70px_rgba(59,130,246,0.7)]">
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Get in touch</p>
          <h2 className="mt-4 text-4xl font-semibold text-white">Let&apos;s Work Together</h2>
          <p className="mt-4 max-w-xl text-gray-300">
            Reach out for project enquiries, collaborations, or to discuss your next Shopify store.
          </p>

          <div className="mt-10 space-y-4">
            <div className="rounded-3xl bg-[#07121f]/90 p-5 text-gray-300 shadow-[0_25px_80px_-60px_rgba(59,130,246,0.9)]">
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-300" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-gray-400">Email</p>
                  <p className="mt-1 text-white">sunilyadav0148@gmail.com</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-[#07121f]/90 p-5 text-gray-300 shadow-[0_25px_80px_-60px_rgba(59,130,246,0.9)]">
              <div className="flex items-center gap-4">
                <FaPhone className="text-cyan-300" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-gray-400">Phone</p>
                  <p className="mt-1 text-white">+91 77738 23138</p>
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-[#07121f]/90 p-5 text-gray-300 shadow-[0_25px_80px_-60px_rgba(59,130,246,0.9)]">
              <div className="flex items-center gap-4">
                <HiLocationMarker className="text-cyan-300 text-2xl" />
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-gray-400">Location</p>
                  <p className="mt-1 text-white">India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-[32px] border border-white/10 bg-white/5 p-6">
            <p className="mb-4 text-gray-300">Connect with me</p>
            <div className="flex items-center gap-4">
              <a href="https://www.linkedin.com/in/sunil-yadav-09804016b/" className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-xl text-gray-300 transition hover:bg-cyan-400/20 hover:text-cyan-300">
                <FaLinkedin />
              </a>
              <a href="javascript:void(0)" className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-xl text-gray-300 transition hover:bg-purple-400/20 hover:text-purple-300">
                <FaGithub />
              </a>
              <a href="https://www.instagram.com/___sunil.yadav?igsh=eTJvaWxxcm4xdjZ1" className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-xl text-gray-300 transition hover:bg-pink-400/20 hover:text-pink-300">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-[40px] border border-white/10 bg-white/5 p-8 shadow-[0_40px_120px_-70px_rgba(59,130,246,0.7)]">
          <form className="space-y-6">
            <div>
              <label className="mb-2 block text-sm text-gray-400">Your Name</label>
              <input className="w-full rounded-3xl border border-white/10 bg-[#07121f] px-4 py-3 text-white outline-none transition focus:border-cyan-300" placeholder="Sunil Yadav" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-gray-400">Your Email</label>
              <input className="w-full rounded-3xl border border-white/10 bg-[#07121f] px-4 py-3 text-white outline-none transition focus:border-cyan-300" placeholder="sunilyadav0148@gmail.com" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-gray-400">Your Message</label>
              <textarea className="w-full rounded-3xl border border-white/10 bg-[#07121f] px-4 py-3 text-white outline-none transition focus:border-cyan-300" rows="5" placeholder="Write your message..."></textarea>
            </div>
            <button className="w-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-black transition hover:scale-105">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}