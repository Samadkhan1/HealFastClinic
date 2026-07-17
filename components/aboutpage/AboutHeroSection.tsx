"use client";

import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="py-24 bg-gradient-to-b from-[rgba(61,77,201,0.08)] to-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl font-bold text-gray-900">
            Islamabad Health Services
          </h1>

          <p className="mt-4 text-[rgba(61,77,201,0.95)] font-semibold">
            Naval Anchorage • PMDC Verified Hospital
          </p>

          <p className="mt-6 text-gray-600 leading-relaxed">
            A modern multi-specialty hospital offering Gynecology, Pediatrics,
            Surgery, Psychology, and General Medicine with expert care.
          </p>
        </motion.div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl overflow-hidden shadow-xl"
        >
          <img
            src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=900"
            className="w-full h-[420px] object-cover"
          />
        </motion.div>

      </div>
    </section>
  );
}