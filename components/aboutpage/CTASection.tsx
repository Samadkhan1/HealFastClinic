"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function AboutCTA() {
  const router = useRouter();

  return (
    <section className="py-24 bg-[rgba(61,77,201,0.95)] text-white text-center">

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >

        <h2 className="text-4xl font-bold">
          Book Your Appointment Today
        </h2>

        <p className="mt-4 text-white/80">
          Get expert consultation from verified doctors
        </p>

        <div className="mt-8 flex justify-center gap-4">

          <button
            onClick={() => router.push("/doctors")}
            className="px-6 py-3 bg-white text-[rgba(61,77,201,0.95)] rounded-xl"
          >
            View Doctors
          </button>

          <button
            onClick={() => router.push("/book-appointment")}
            className="px-6 py-3 border border-white rounded-xl"
          >
            Book Appointment
          </button>

        </div>

      </motion.div>

    </section>
  );
}