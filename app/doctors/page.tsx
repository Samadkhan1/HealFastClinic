"use client";

import { motion } from "framer-motion";
import doctorsData from "@/data/doctors.json";
import Link from "next/link";

export default function DoctorsPage() {
  const doctors = doctorsData;

  return (
    <main className="bg-gradient-to-b from-[rgba(52,71,213,0.92)] to-white overflow-hidden">
      {/* HERO */}
      <section className="relative py-32">
        {/* glow */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[rgba(61,77,201,0.12)] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[rgba(61,77,201,0.08)] rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl font-bold text-gray-100"
          >
            Meet Our Expert Doctors
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-6 text-gray-200 max-w-3xl mx-auto leading-relaxed"
          >
            Islamabad Health Services is proud to have experienced PMDC-verified
            doctors providing specialized healthcare in Gynecology, Pediatrics,
            General Surgery, Psychology, and Emergency Care with compassionate
            patient-centered treatment.
          </motion.p>
        </div>
      </section>

      {/* DOCTORS GRID */}
      <section className="pb-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {doctors.map((doctor: any, index: number) => (
              <motion.div
                key={doctor.id || index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4 }}
                className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition"
              >
                {/* TOP */}
                <div className="relative p-8 pb-6">
                  {/* glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[rgba(61,77,201,0.08)] rounded-full blur-3xl" />

                  <div className="relative flex items-center gap-5">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-24 h-24 rounded-2xl object-cover border-4 border-white shadow-lg"
                    />

                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[rgba(61,77,201,0.1)] text-[rgba(61,77,201,0.95)] text-xs font-semibold">
                        PMDC Verified
                      </span>

                      <h2 className="mt-3 text-xl font-bold text-gray-900 leading-tight">
                        {doctor.name}
                      </h2>

                      <p className="text-[rgba(61,77,201,0.95)] font-medium text-sm">
                        {doctor.specialty}
                      </p>
                    </div>
                  </div>

                  {/* qualification */}
                  <p className="mt-6 text-gray-500 text-sm leading-relaxed">
                    {Array.isArray(doctor.qualification)
                      ? doctor.qualification.join(", ")
                      : doctor.qualification}
                  </p>
                </div>

                {/* STATS */}
                <div className="grid grid-cols-2 border-t border-b border-gray-100">
                  <div className="p-4 text-center">
                    <h3 className="text-lg font-bold text-gray-900">
                      {doctor.experience}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">Experience</p>
                  </div>

                  <div className="p-4 text-center border-l border-r border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900">
                      {doctor.patientSatisfaction}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">Satisfaction</p>
                  </div>
                </div>

                {/* BOTTOM */}
                <div className="p-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">Consultation Fee</p>

                      <h3 className="text-2xl font-bold text-[rgba(61,77,201,0.95)]">
                        {doctor.fee}
                      </h3>
                    </div>

                    <span className="px-3 py-2 rounded-full bg-green-100 text-green-700 text-xs font-semibold">
                      {(Object.values(doctor.timings ?? {}) as string[])[0] ??
                        "Available"}
                    </span>
                  </div>

                  {/* BUTTONS */}
                  <div className="mt-8 flex gap-3">
                    <Link
                      href={`/doctors/${doctor.slug}`}
                      className="flex-1 flex items-center justify-center py-3 rounded-xl bg-[rgba(61,77,201,0.95)] text-white font-medium hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
                    >
                      Book Appointment
                    </Link>

                    <Link
                      href={`/doctors/${doctor.slug}`}
                      className="flex-1 flex items-center justify-center py-3 rounded-xl border border-[rgba(61,77,201,0.25)] text-[rgba(61,77,201,0.95)] font-medium hover:bg-[rgba(61,77,201,0.06)] hover:-translate-y-0.5 transition-all duration-200"
                    >
                      View Profile
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO SECTION */}
      <section className="pb-28">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10">
            <h2 className="text-3xl font-bold text-gray-900">
              Best Doctors in Islamabad Health Services
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed">
              Islamabad Health Services provides access to highly qualified
              PMDC-verified doctors in Islamabad specializing in Gynecology,
              Pediatrics, General Surgery, Psychology, and Emergency Care. Our
              experienced medical professionals are dedicated to delivering
              personalized and patient-focused healthcare using modern medical
              facilities and advanced treatment methods.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Whether you need expert consultation, routine checkups, emergency
              medical support, or specialized treatment, Islamabad Health
              Services ensures trusted healthcare services for families across
              Islamabad and surrounding areas.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
