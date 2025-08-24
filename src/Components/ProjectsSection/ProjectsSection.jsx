import { Splide, SplideSlide } from "@splidejs/react-splide";
import { projectsCards } from "../../../Data/Data";
import { motion } from "framer-motion"; // ✅ Framer Motion
import "@splidejs/react-splide/css";

export default function ProjectsSection() {
  return (
    /* ================== PROJECTS SECTION ================== */
    <section
      id="projects"
      className="py-12 px-4 md:px-12 lg:px-16 max-w-[84rem] mx-auto"
      role="region"
      aria-labelledby="projects-title"
    >
      {/* ===== Section Header ===== */}
      <motion.header
        className="text-center mb-12"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2
          id="projects-title"
          className="text-4xl font-bold text-gray-900"
        >
          Projects{" "}
          <span className="underline font-normal">Completed</span>
        </h2>
        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          Crafting Spaces, Building Legacies — Explore Our Portfolio
        </p>
      </motion.header>

      {/* ===== Projects Slider ===== */}
      <div className="overflow-visible relative">
        <Splide
          aria-label="Our completed projects slider"
          className="w-full relative"
          options={{
            type: "loop", // يلف لا نهائي
            perMove: 1,
            perPage: 4,
            gap: "1rem",
            autoplay: true,
            interval: 2000,
            pauseOnHover: true,
            drag: "free",
            // ===== Responsive breakpoints =====
            breakpoints: {
              1280: { perPage: 3 },
              1024: { perPage: 2 },
              640: { perPage: 1 },
            },
          }}
        >
          {projectsCards.map((card, index) => (
            <SplideSlide
              key={card.id}
              className="h-[420px] z-10 relative group"
            >
              {/* ===== Animated Card ===== */}
              <motion.div
                className="h-full overflow-hidden rounded-xl shadow-md"
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {/* ===== Project Image ===== */}
                <img
                  src={card.img}
                  alt={`Project ${card.title} located in ${card.location}`}
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* ===== Project Info Box ===== */}
                <motion.div
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-5 py-3 w-fit rounded-lg shadow-lg"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <h3 className="font-bold text-gray-900 text-sm text-nowrap">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-600 text-nowrap">
                    {card.price} &nbsp; | &nbsp; {card.location}
                  </p>
                </motion.div>
              </motion.div>
            </SplideSlide>
          ))}
        </Splide>
      </div>
      {/* ===== End Projects Slider ===== */}
    </section>
    /* ================== END PROJECTS SECTION ================== */
  );
}
