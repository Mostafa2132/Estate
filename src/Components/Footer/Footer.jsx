"use client";
import { motion } from "framer-motion";
import { FacebookIcon, GhostIcon, TowerControl } from "lucide-react";

export default function Footer() {
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: i * 0.15 },
    }),
  };

  return (
    <footer
      className="mt-auto bg-neutral-900 text-gray-300 dark:bg-neutral-950"
      role="contentinfo"
    >
      <div className="w-full max-w-[85rem] py-12 px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <motion.div
            className="col-span-full lg:col-span-1"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <a
              href="/"
              className="text-2xl font-extrabold text-sky-400 hover:text-sky-300 transition"
              aria-label="Go to homepage"
            >
              <img src="/imgs/logo.webp" alt="" />
            </a>
            <p className="mt-2 text-sm text-gray-400">
              Building modern web experiences.
            </p>
          </motion.div>

          {/* Product Links */}
          <motion.div
            className="col-span-1"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <h4 className="font-semibold text-white">Product</h4>
            <ul className="mt-4 space-y-2">
              {["Pricing", "Changelog", "Docs"].map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-sky-400 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div
            className="col-span-1"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            <h4 className="font-semibold text-white">Company</h4>
            <ul className="mt-4 space-y-2">
              {["About", "Blog", "Jobs"].map((item, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-sky-400 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            className="col-span-2"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
          >
            <h4 className="font-semibold text-white">Stay up to date</h4>
            <form className="mt-4 flex flex-col sm:flex-row gap-3">
              <label htmlFor="newsletter" className="sr-only">
                Enter your email
              </label>
              <input
                id="newsletter"
                type="email"
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-2.5 rounded-lg border border-gray-600 text-gray-100 bg-neutral-800 focus:border-sky-500 focus:ring-2 focus:ring-sky-500 outline-none transition"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 transition text-white font-medium shadow-md"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-2 text-sm text-gray-400">
              Get new updates & offers. No spam.
            </p>
          </motion.div>
        </div>
        {/* End Grid */}

        {/* Bottom Section */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-700 pt-6"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
        >
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Mostafa M.Ebrahem 🚀❤
          </p>

          {/* Socials */}
          <div className="flex gap-3">
            {[
              { label: "Facebook", icon:<TowerControl /> },
              { label: "Twitter", icon: <FacebookIcon /> },
              { label: "GitHub", icon: <GhostIcon /> },
            ].map((social, i) => (
              <a
                key={i}
                href="#"
                aria-label={social.label}
                className="size-10 flex items-center justify-center rounded-lg bg-neutral-800 hover:bg-sky-600 text-gray-300 hover:text-white transition"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
