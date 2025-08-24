"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center p-8 rounded-2xl bg-black/40 backdrop-blur-lg shadow-2xl border border-white/10"
      >
        {/* الأيقونة */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="flex justify-center mb-6"
        >
          <AlertTriangle className="w-20 h-20 text-red-500 drop-shadow-lg" />
        </motion.div>

        {/* العنوان */}
        <motion.h1
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-7xl font-extrabold tracking-widest text-red-500 drop-shadow-md"
        >
          404
        </motion.h1>

        {/* النص */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-4 text-xl text-gray-300"
        >
          Oops! The page you’re looking for doesn’t exist.
        </motion.p>

        {/* الزر */}
        <motion.a
          href="/"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 text-white font-semibold shadow-lg hover:bg-red-700 transition"
        >
          <Home className="w-5 h-5" />
          Back to Home
        </motion.a>
      </motion.div>
    </div>
  );
}
