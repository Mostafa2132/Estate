import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    /* ================== HERO SECTION ================== */
    <section
      id="hero"
      className="pt-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center"
      role="region"
      aria-label="Hero section with main heading, description and call to actions"
    >
      {/* Main Heading */}
      <motion.h1
        className="text-4xl sm:text-6xl font-bold text-white"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        Explore homes that fit your dreams
      </motion.h1>

      {/* Sub Heading */}
      <motion.p
        className="text-lg sm:text-2xl text-white mt-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
      >
        Find your dream home with ease
      </motion.p>

      {/* Buttons */}
      <motion.div
        className="flex gap-4 items-center justify-center mt-8"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
      >
        {/* Projects button */}
        <a
          href="#projects"
          className="border border-white text-white px-8 py-2 rounded focus:outline-none focus:ring-2 focus:ring-sky-400"
          aria-label="View our projects section"
        >
          Projects
        </a>

        {/* Contact us button */}
        <a
          href="#contact"
          className="bg-sky-600 text-nowrap hover:bg-sky-700 transition duration-300 text-white px-8 py-3 rounded focus:outline-none focus:ring-2 focus:ring-sky-400"
          aria-label="Contact us section"
        >
          Contact us
        </a>
      </motion.div>
    </section>
    /* ================== END HERO SECTION ================== */
  );
}
