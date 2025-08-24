import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { customerCards } from "../../../Data/Data";

export default function CustomerSection() {
  const stars = Array.from({ length: 5 }, (_, index) => index + 1);

  return (
    /* ================== CUSTOMER TESTIMONIALS ================== */
    <section
      id="testimonials"
      className="py-12 p-4 md:p-12 lg:p-16 max-w-[84rem] mx-auto"
      role="region"
      aria-labelledby="testimonials-title"
    >
      {/* ===== Section Header ===== */}
      <header className="text-center mb-12">
        <h2
          id="testimonials-title"
          className="text-4xl font-bold text-gray-900"
        >
          Customer <span className="underline font-normal">Testimonials</span>
        </h2>
        <p className="text-gray-500 mt-4">
          Real Stories from Those Who Found Home <br /> with Us
        </p>
      </header>

      {/* ===== Testimonials Grid ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {customerCards.map((card, index) => (
          <motion.article
            key={card.id}
            className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition-shadow duration-300"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: false ,amount: 0.5}}
            aria-label={`Testimonial from ${card.name}, ${card.title}`}
          >
            {/* ===== Customer Image ===== */}
            <div className="w-24 h-24 rounded-full overflow-hidden shadow-md mb-4">
              <img
                src={card.img}
                alt={`Photo of ${card.name}, ${card.title}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            {/* ===== Customer Info ===== */}
            <h3 className="text-xl font-semibold text-gray-900">{card.name}</h3>
            <p className="text-sm text-gray-500">{card.title}</p>

            {/* ===== Rating Stars ===== */}
            <div
              className="flex gap-1 justify-center mt-2"
              aria-label={`Rating: ${card.rate} out of 5 stars`}
            >
              {stars.map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 ${
                    star <= card.rate
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>

            {/* ===== Quote ===== */}
            <p className="text-gray-600 mt-4 leading-relaxed max-w-[20rem]">
              “{card.quote}”
            </p>
          </motion.article>
        ))}
      </div>
      {/* ===== End Testimonials Grid ===== */}
    </section>
    /* ================== END CUSTOMER TESTIMONIALS ================== */
  );
}
