import { aboutCards } from "../../../Data/Data";
import { motion } from "framer-motion";

export default function About() {
  return (
    /* ================== ABOUT SECTION ================== */
    <section
      id="about"
      className="py-12 p-4 max-w-[84rem] overflow-hidden mx-auto"
      role="region"
      aria-labelledby="about-title"
    >
      {/* ===== Section Header ===== */}
      <header className="text-center">
        <h2
          id="about-title"
          className="text-4xl font-bold text-gray-900"
        >
          About <span className="underline font-normal">Our Brand</span>
        </h2>
        <p className="text-gray-500 mt-4">
          Passionate About Properties, Dedicated to <br /> Your Vision
        </p>
      </header>

      {/* ===== Section Content ===== */}
      <div className="flex flex-wrap justify-center mt-12 gap-6">
        {/* Left Side Image */}
        <motion.div
          className="h-[600px] flex-1 min-w-[300px] max-w-[500px]"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <img
            src="imgs/brand_img.webp"
            className="w-full h-full object-cover rounded-lg shadow-lg"
            alt="Our brand building with modern design"
            loading="lazy"
          />
        </motion.div>

        {/* Right Side Content */}
        <motion.div
          className="p-6 mt-12 flex-1 min-w-[300px]"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        >
          {/* Cards Grid */}
          <div className="grid grid-cols-2 gap-8">
            {aboutCards.map((card) => (
              <motion.div
                key={card.id}
                className="bg-white rounded-md shadow-md p-4"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              >
                <div className="flex flex-col items-center gap-2 text-center">
                  <span className="text-4xl font-bold text-sky-600">
                    {card.exp}
                  </span>
                  <h3 className="text-sm text-gray-700 font-semibold">
                    {card.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Description */}
          <p className="mt-8 text-gray-500 max-w-[600px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. It has been the industry's standard dummy text ever since
            the 1500s, when an unknown printer scrambled a galley of type to
            make a type specimen book.
          </p>

          {/* CTA Button */}
          <motion.a
            href="#projects"
            className="inline-block bg-sky-600 mt-6 hover:bg-sky-700 transition duration-300 text-white px-8 py-3 rounded focus:outline-none focus:ring-2 focus:ring-sky-400"
            aria-label="Learn more about our brand and projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More
          </motion.a>
        </motion.div>
      </div>
    </section>
    /* ================== END ABOUT SECTION ================== */
  );
}
