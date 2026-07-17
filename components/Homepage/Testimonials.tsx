"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Ayesha Khan",
    role: "Patient",
    message:
      "The doctors are extremely professional and caring. I had a great experience with Gynecology services. Highly recommended!",
    image: "https://randomuser.me/api/portraits/women/21.jpg",
  },
  {
    name: "Muhammad Ali",
    role: "Patient",
    message:
      "Excellent hospital with modern facilities. The pediatric care for my child was outstanding. Very satisfied!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Fatima Noor",
    role: "Patient",
    message:
      "Very clean environment and polite staff. Doctors listen carefully and provide proper guidance. Great experience.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

export default function TestimonialSection() {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      next();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const t = testimonials[index];

  return (
    <section className="relative py-24 bg-white overflow-hidden">


      <div className="relative max-w-5xl mx-auto px-6 text-center">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-gray-900">
          What Our Patients Say
        </h2>
        <p className="mt-3 text-gray-600">
          Real feedback from our patients at Islamabad Health Services.
        </p>

        {/* Testimonial Card */}
        <div className="mt-14 relative bg-white shadow-xl rounded-2xl p-10 border border-gray-100 transition-all duration-500">

          {/* Avatar */}
          <div className="flex justify-center">
            <img
              src={t.image}
              alt={t.name}
              className="w-20 h-20 rounded-full object-cover border-4 border-[rgba(61,77,201,0.2)]"
            />
          </div>

          {/* Stars */}
          <div className="flex justify-center mt-4 text-yellow-400">
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <Star key={i} size={18} fill="currentColor" />
              ))}
          </div>

          {/* Message */}
          <p className="mt-6 text-gray-600 leading-relaxed max-w-2xl mx-auto">
            "{t.message}"
          </p>

          {/* Name */}
          <h3 className="mt-6 text-lg font-semibold text-[rgba(61,77,201,0.95)]">
            {t.name}
          </h3>

          <p className="text-gray-500 text-sm">{t.role}</p>

          {/* Controls */}
          <div className="absolute top-1/2 left-4 -translate-y-1/2">
            <button
              onClick={prev}
              className="p-2 rounded-full bg-white shadow hover:bg-gray-50 transition"
            >
              <ChevronLeft />
            </button>
          </div>

          <div className="absolute top-1/2 right-4 -translate-y-1/2">
            <button
              onClick={next}
              className="p-2 rounded-full bg-white shadow hover:bg-gray-50 transition"
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-6 gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition ${
                i === index
                  ? "bg-[rgba(61,77,201,0.95)]"
                  : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}