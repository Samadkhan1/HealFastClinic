"use client";

import doctors from "@/data/doctors.json";
import Link from "next/link";

export default function DoctorsSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* FIXED BACKGROUND IMAGE */}
      <div
        className="fixed inset-0 bg-center bg-cover -z-20"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1600&auto=format&fit=crop&q=60')",
        }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-[rgba(61,77,201,0.29)] -z-10" />

      <div className="relative max-w-7xl mx-auto px-6 z-10">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-white">Our Expert Doctors</h2>
          <p className="mt-4 text-white/80 max-w-2xl mx-auto">
            Meet our experienced PMDC-verified specialists dedicated to
            providing quality healthcare and patient-centered treatment.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doc: any, index: number) => (
            <div
              key={doc.id || index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition"
            >
              <div className="flex justify-center">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-[rgba(61,77,201,0.2)]"
                />
              </div>

              <h3 className="mt-4 text-center text-lg font-semibold text-[rgba(61,77,201,0.95)]">
                {doc.name}
              </h3>

              <p className="text-center text-gray-600 text-sm mt-1">
                {doc.specialty}
              </p>

              <p className="text-center text-gray-500 text-sm mt-1">
                {doc.experience} Experience
              </p>
              <div className="mt-6 space-y-3">
                <Link
                  href="/book-appointment"
                  className="w-full flex items-center justify-center py-2.5 rounded-lg bg-[rgba(61,77,201,0.95)] text-white text-sm font-medium shadow-sm hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200"
                >
                  Book Appointment
                </Link>

                <Link
                  href={`/doctors/${doc.slug}`}
                  className="w-full flex items-center justify-center py-2.5 rounded-lg border border-[rgba(61,77,201,0.25)] text-[rgba(61,77,201,0.95)] text-sm font-medium hover:bg-[rgba(61,77,201,0.06)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
