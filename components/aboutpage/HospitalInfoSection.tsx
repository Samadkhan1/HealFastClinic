"use client";

import { motion } from "framer-motion";

const services = [
  { title: "Pediatric Care", desc: "Child healthcare & vaccination support" },
  { title: "Gynecology", desc: "Women health & maternity services" },
  { title: "General Surgery", desc: "Advanced surgical procedures" },
  { title: "Psychology", desc: "Mental health & counseling support" },
  { title: "Emergency Care", desc: "24/7 critical care unit" },
  { title: "Diagnostics", desc: "Modern lab & imaging services" },
  { title: "Laboratory", desc: "Accurate medical testing" },
  { title: "Surgical Unit", desc: "Safe & sterile operation rooms" },
];

const departments = [
  "Gynecology & Obstetrics",
  "Pediatrics",
  "General Surgery",
  "Psychology",
  "Emergency Medicine",
  "Laboratory Services",
];

export default function AboutInfo() {
  return (
    <section className="py-28 bg-gradient-to-b from-white to-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Modern Healthcare Services
          </h2>

          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
            Advanced medical care with specialist doctors, modern equipment,
            and patient-first approach in Islamabad Health Services.
          </p>
        </motion.div>

        {/* SERVICES GRID */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {services.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="group relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition"
            >

              {/* accent glow */}
              <div className="absolute inset-0 rounded-2xl bg-[rgba(61,77,201,0.06)] opacity-0 group-hover:opacity-100 transition" />

              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-[rgba(61,77,201,0.1)] mb-4" />

                <h3 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>

                <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>

            </motion.div>
          ))}

        </div>

        {/* ABOUT TEXT BLOCK */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mt-20 grid lg:grid-cols-2 gap-10 items-center"
        >

          <div>
            <h3 className="text-3xl font-bold text-gray-900">
              Trusted Hospital in Islamabad
            </h3>

            <p className="mt-4 text-gray-500 leading-relaxed">
              Islamabad Health Services is a modern multi-specialty hospital
              located in Naval Anchorage. We focus on delivering safe, reliable,
              and high-quality healthcare with experienced PMDC-verified doctors.
            </p>

            <p className="mt-4 text-gray-500 leading-relaxed">
              Our facility includes emergency care, advanced diagnostics,
              surgical units, and specialized departments under one roof.
            </p>
          </div>

          {/* RIGHT STATS CARD */}
          <div className="grid grid-cols-2 gap-4">

            <div className="p-6 bg-white rounded-2xl shadow-sm border">
              <h4 className="text-2xl font-bold text-[rgba(61,77,201,0.95)]">
                24/7
              </h4>
              <p className="text-sm text-gray-500 mt-1">Emergency Care</p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-sm border">
              <h4 className="text-2xl font-bold text-[rgba(61,77,201,0.95)]">
                10+
              </h4>
              <p className="text-sm text-gray-500 mt-1">Specialists</p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-sm border">
              <h4 className="text-2xl font-bold text-[rgba(61,77,201,0.95)]">
                1000+
              </h4>
              <p className="text-sm text-gray-500 mt-1">Patients Served</p>
            </div>

            <div className="p-6 bg-white rounded-2xl shadow-sm border">
              <h4 className="text-2xl font-bold text-[rgba(61,77,201,0.95)]">
                100%
              </h4>
              <p className="text-sm text-gray-500 mt-1">Care Quality</p>
            </div>

          </div>

        </motion.div>

        {/* DEPARTMENTS */}
        <div className="mt-24">

          <h3 className="text-3xl font-bold text-center text-gray-900">
            Hospital Departments
          </h3>

          <div className="mt-10 flex flex-wrap justify-center gap-3">

            {departments.map((dept, i) => (
              <span
                key={i}
                className="px-5 py-2 rounded-full bg-white border text-sm text-gray-600 shadow-sm hover:border-[rgba(61,77,201,0.3)] hover:text-[rgba(61,77,201,0.95)] transition"
              >
                {dept}
              </span>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}