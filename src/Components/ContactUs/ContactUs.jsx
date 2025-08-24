
import { motion } from "framer-motion";

export default function ContactUs() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-12 p-4 md:p-12 lg:p-16 bg-gray-50"
    >
      {/* ==== Header Section ==== */}
      <motion.div
        className="text-center max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h1
          id="contact-heading"
          className="text-3xl md:text-4xl font-bold text-gray-900"
        >
          Contact <span className="underline font-normal">With Us</span>
        </h1>
        <p className="text-gray-600 mt-4 text-base md:text-lg">
          Ready to Make a Move? Let’s Build Your <br />
          Future Together
        </p>
      </motion.div>

      {/* ==== Contact Form ==== */}
      <motion.div
        className="mt-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        viewport={{ once: true }}
      >
        <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-lg">
          <form
            className="space-y-6"
            method="POST"
            aria-label="Contact form"
          >
            {/* === Name & Email === */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-gray-700 mb-1 font-medium"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  required
                  aria-required="true"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
                />
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-gray-700 mb-1 font-medium"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  aria-required="true"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
                />
              </div>
            </div>

            {/* === Message Textarea === */}
            <div>
              <label
                htmlFor="message"
                className="block text-gray-700 mb-1 font-medium"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Write your message here..."
                required
                aria-required="true"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
              ></textarea>
            </div>

            {/* === Submit Button with Motion === */}
            <div className="flex justify-center">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-sky-600 text-white px-8 py-3 rounded-lg shadow-md hover:bg-sky-700 transition"
              >
                Send Message
              </motion.button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
