"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    title: "EXPERT MULTI-SPECIALTY CARE",
    description:
      "Islamabad Health Services provides advanced medical care across Gynecology, Pediatrics, Surgery, Psychology, and General Medicine with PMDC-verified doctors.",
  },
  {
    title: "TRUSTED PMDC VERIFIED DOCTORS",
    description:
      "Consult experienced specialists including gynecologists, pediatricians, surgeons, and psychologists dedicated to accurate diagnosis and effective treatment.",
  },
  {
    title: "COMPREHENSIVE PATIENT CARE",
    description:
      "From consultation to treatment and follow-ups, we ensure complete healthcare support with modern facilities and patient-focused services in Islamabad.",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#1a29d2]">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/doctor.jpg"
          alt="Doctor"
          fill
          priority
          className="object-cover object-[75%_center] sm:object-right"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(61,77,201,0.96)] via-[rgba(61,77,201,0.85)] lg:via-[rgba(61,77,201,0.66)] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-20 flex min-h-screen items-center px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 pb-24">
        <div className="mx-auto w-full max-w-7xl">
          <div className="max-w-4xl">
            {/* Animated Text */}
            <div key={activeSlide} className="animate-slide">
              <h1 className="mb-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-tight text-white">
                {slides[activeSlide].title}
              </h1>

              <p className="mb-8 max-w-2xl text-base sm:text-lg  leading-relaxed text-white/95">
                {slides[activeSlide].description}
              </p>
            </div>

            {/* Button */}
            <button className="rounded-lg bg-white px-5 sm:px-6 py-3 text-base sm:text-md font-semibold text-[rgba(61,77,201,0.95)] transition duration-300 hover:scale-105 hover:bg-gray-100">
              Read More
            </button>
          

            </div>
          {/* Slider Dots */}
          <div className="mt-10 mb-10  sm:mt-14 flex items-center justify-center gap-3 sm:gap-4">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-3 w-3 rounded-full border-2 border-white cursor-pointer transition-all duration-300 ${
                  activeSlide === index
                    ? "bg-white scale-110"
                    : "bg-transparent"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Curved Shape */}
      <div className="custom-shape-divider-bottom-1778672176">
        <svg
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
            className="shape-fill"
          />
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
            className="shape-fill"
          />
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            className="shape-fill"
          />
        </svg>
      </div>

      <style jsx>{`
        .animate-slide {
          animation: slideText 0.7s ease;
        }

        @keyframes slideText {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .custom-shape-divider-bottom-1778672176 {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          overflow: hidden;
          line-height: 0;
        }

        .custom-shape-divider-bottom-1778672176 svg {
          width: calc(100% + 1.3px);
          height: 70px;
        }

        .shape-fill {
          fill: #ffffff;
        }

        @media (min-width: 768px) {
          .custom-shape-divider-bottom-1778672176 svg {
            height: 120px;
          }
        }
      `}</style>
    </section>
  );
}
