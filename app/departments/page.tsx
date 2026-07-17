"use client";

import { motion } from "framer-motion";

const departments = [
  {
    title: "Gynecology & Obstetrics",
    description:
      "Expert women healthcare services including pregnancy care, fertility consultation, and advanced gynecological treatments.",
    image:
      "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=900",
  },
  {
    title: "Pediatrics",
    description:
      "Comprehensive child healthcare services including newborn care, vaccination, nutrition, and pediatric consultation.",
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?w=900",
  },
  {
    title: "General Surgery",
    description:
      "Modern surgical procedures performed by experienced surgeons using advanced medical equipment and techniques.",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=900",
  },
  {
    title: "Psychology & Mental Health",
    description:
      "Professional psychological counseling and mental health support for stress, anxiety, depression, and behavioral issues.",
    image:
      "https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=900",
  },
  {
    title: "Emergency Care",
    description:
      "24/7 emergency medical services with trained staff and quick response healthcare facilities.",
    image:
      "https://images.unsplash.com/photo-1587351021759-3e566b3db4f1?w=900",
  },
  {
    title: "Laboratory & Diagnostics",
    description:
      "Advanced laboratory testing and diagnostics services ensuring accurate and reliable medical reports.",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=900",
  },
];

export default function DepartmentsPage() {
  return (
    <main className="bg-gradient-to-b from-[rgba(40,61,218,0.84)] to-white overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative py-32">

        {/* background glow */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[rgba(61,77,201,0.12)] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[rgba(61,77,201,0.08)] rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 text-center">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl font-bold text-gray-100"
          >
            Our Medical Departments
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-6 text-gray-100 max-w-3xl mx-auto leading-relaxed"
          >
            Islamabad Health Services provides advanced healthcare facilities
            in Islamabad with specialized departments including Gynecology,
            Pediatrics, General Surgery, Psychology, Emergency Care, and
            Diagnostic Services. Our experienced PMDC-verified doctors ensure
            high-quality patient-centered treatment using modern medical
            technology and compassionate care.
          </motion.p>

        </div>
      </section>

      {/* DEPARTMENTS GRID */}
      <section className="pb-28">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

            {departments.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-gray-100 transition"
              >

                {/* IMAGE */}
                <div className="relative overflow-hidden">
                  <img
                    src={dept.image}
                    alt={dept.title}
                    className="w-full h-60 object-cover group-hover:scale-105 transition duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>

                {/* CONTENT */}
                <div className="p-7">

                  <div className="w-12 h-12 rounded-2xl bg-[rgba(61,77,201,0.1)] mb-5" />

                  <h2 className="text-2xl font-bold text-gray-900">
                    {dept.title}
                  </h2>

                  <p className="mt-4 text-gray-500 leading-relaxed">
                    {dept.description}
                  </p>

                  {/* BUTTON */}
                  <button className="mt-6 px-5 py-3 rounded-xl bg-[rgba(61,77,201,0.95)] text-white text-sm font-medium hover:opacity-90 transition">
                    Explore Department
                  </button>

                </div>

              </motion.div>
            ))}

          </div>

        </div>
      </section>

      {/* SEO CONTENT SECTION */}
      <section className="pb-28">

        <div className="max-w-5xl mx-auto px-6">

          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10">

            <h3 className="text-3xl font-bold text-gray-900">
              Best Multi-Specialty Hospital in Islamabad
            </h3>

            <p className="mt-6 text-gray-600 leading-relaxed">
              Islamabad Health Services is one of the leading healthcare
              facilities in Naval Anchorage, Islamabad, offering modern medical
              treatment through highly qualified specialists and advanced
              healthcare technology. We are committed to providing reliable,
              patient-focused healthcare services in Gynecology, Pediatrics,
              Surgery, Psychology, Emergency Medicine, and Diagnostics.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Our mission is to deliver safe, affordable, and high-quality
              healthcare services while ensuring comfort, trust, and long-term
              wellness for every patient. With experienced PMDC-verified
              doctors and modern facilities, Islamabad Health Services
              continues to provide trusted medical care for families across
              Islamabad and surrounding areas.
            </p>

          </div>

        </div>
      </section>

    </main>
  );
}