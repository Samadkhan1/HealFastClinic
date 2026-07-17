"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock3,
  Send,
} from "lucide-react";

export default function ContactPage() {
  return (
    <main className="bg-gradient-to-b from-[rgba(38,58,206,0.87)] to-white overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative py-16 sm:py-20 lg:py-32">

        {/* background glow */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[rgba(61,77,201,0.12)] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[rgba(61,77,201,0.08)] rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 text-center">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-100 leading-tight"
          >
            Contact Islamabad Health Services
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-4 sm:mt-6 text-sm sm:text-base text-gray-200 max-w-3xl mx-auto leading-relaxed"
          >
            Get in touch with Islamabad Health Services for appointments,
            doctor consultations, emergency care, laboratory services,
            and healthcare information. Our team is always ready to assist
            patients with professional and compassionate medical support.
          </motion.p>

        </div>
      </section>

      {/* CONTACT SECTION */}
  <section className="pb-16 sm:pb-20 lg:pb-28">
  <div className="max-w-7xl mx-auto px-4 sm:px-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">

      {/* LEFT SIDE */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl lg:rounded-3xl p-5 sm:p-8 lg:p-10 border border-gray-100 shadow-sm"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Contact Information
        </h2>

        <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed">
          Islamabad Health Services is committed to providing quality
          healthcare services with experienced specialists and modern
          medical facilities in Islamabad.
        </p>

        {/* INFO ITEMS */}
        <div className="mt-8 sm:mt-10 space-y-6">

          {/* ADDRESS */}
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 rounded-xl sm:rounded-2xl bg-[rgba(61,77,201,0.1)] flex items-center justify-center text-[rgba(61,77,201,0.95)]">
              <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                Hospital Address
              </h3>

              <p className="mt-1 text-sm sm:text-base text-gray-500">
                Naval Anchorage, Islamabad, Pakistan
              </p>
            </div>
          </div>

          {/* PHONE */}
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 rounded-xl sm:rounded-2xl bg-[rgba(61,77,201,0.1)] flex items-center justify-center text-[rgba(61,77,201,0.95)]">
              <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                Helpline Number
              </h3>

              <p className="mt-1 text-sm sm:text-base text-gray-500">
                042-34500888
              </p>
            </div>
          </div>

          {/* EMAIL */}
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 rounded-xl sm:rounded-2xl bg-[rgba(61,77,201,0.1)] flex items-center justify-center text-[rgba(61,77,201,0.95)]">
              <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                Email Address
              </h3>

              <p className="mt-1 text-sm sm:text-base text-gray-500 break-all">
                info@islamabadhealthservices.com
              </p>
            </div>
          </div>

          {/* TIMING */}
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0 rounded-xl sm:rounded-2xl bg-[rgba(61,77,201,0.1)] flex items-center justify-center text-[rgba(61,77,201,0.95)]">
              <Clock3 className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>

            <div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                Working Hours
              </h3>

              <p className="mt-1 text-sm sm:text-base text-gray-500">
                Monday - Sunday : 24/7 Emergency Services
              </p>
            </div>
          </div>

        </div>

        {/* IMAGE */}
        <div className="mt-8 sm:mt-10 rounded-2xl lg:rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200"
            alt="Hospital"
            className="w-full h-[180px] sm:h-[220px] lg:h-[260px] object-cover"
          />
        </div>
      </motion.div>

      {/* RIGHT SIDE FORM */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl lg:rounded-3xl p-5 sm:p-8 lg:p-10 border border-gray-100 shadow-sm"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Send Us a Message
        </h2>

        <p className="mt-4 text-sm sm:text-base text-gray-600">
          Fill out the form below and our medical support team will
          contact you shortly.
        </p>

        {/* FORM */}
        <form className="mt-8 sm:mt-10 space-y-5 sm:space-y-6">

          {/* NAME */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="mt-2 w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl sm:rounded-2xl border border-gray-200 outline-none focus:border-[rgba(61,77,201,0.5)] transition"
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="mt-2 w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl sm:rounded-2xl border border-gray-200 outline-none focus:border-[rgba(61,77,201,0.5)] transition"
            />
          </div>

          {/* PHONE */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Phone Number
            </label>

            <input
              type="text"
              placeholder="Enter your phone number"
              className="mt-2 w-full h-12 sm:h-14 px-4 sm:px-5 rounded-xl sm:rounded-2xl border border-gray-200 outline-none focus:border-[rgba(61,77,201,0.5)] transition"
            />
          </div>

          {/* MESSAGE */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Message
            </label>

            <textarea
              rows={4}
              placeholder="Write your message..."
              className="mt-2 w-full p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-gray-200 outline-none focus:border-[rgba(61,77,201,0.5)] transition resize-none"
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl bg-[rgba(61,77,201,0.95)] text-white font-medium flex items-center justify-center gap-2 hover:opacity-90 transition"
          >
            Send Message
            <Send size={18} />
          </button>

        </form>
      </motion.div>

    </div>
  </div>
</section>

      {/* MAP SECTION */}
      <section className="pb-28">

        <div className="max-w-7xl mx-auto px-6">

          <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm">

            <div className="p-10">

              <h2 className="text-3xl font-bold text-gray-900">
                Visit Our Hospital
              </h2>

              <p className="mt-4 text-gray-600 leading-relaxed">
                Islamabad Health Services is conveniently located in
                Naval Anchorage, Islamabad, offering easy access to
                quality healthcare services, specialist consultations,
                emergency treatment, and modern diagnostics.
              </p>

            </div>

           
          {/* ================= MAP ================= */}
          <div className="rounded-2xl overflow-hidden shadow-sm h-[350px] sm:h-[400px] lg:h-[400px] min-h-[350px] ">
            <iframe
              title="Google Map"
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=33.56901386212458,73.20055818649487&z=15&output=embed"
              className="w-full h-full"
            />
          </div>

          </div>

        </div>
      </section>

      {/* SEO SECTION */}
      <section className="pb-28">

        <div className="max-w-5xl mx-auto px-6">

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10">

            <h2 className="text-3xl font-bold text-gray-900">
              Trusted Hospital Contact & Appointment Services in Islamabad
            </h2>

            <p className="mt-6 text-gray-600 leading-relaxed">
              Islamabad Health Services provides convenient appointment
              booking, healthcare consultation, and emergency medical
              support in Islamabad. Patients can contact our hospital
              for specialist consultations in Gynecology, Pediatrics,
              General Surgery, Psychology, Diagnostics, and Emergency Care.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Our mission is to provide reliable healthcare assistance
              with compassionate patient support and modern medical
              facilities. Contact Islamabad Health Services today for
              appointments, medical information, and healthcare services
              in Naval Anchorage, Islamabad.
            </p>

          </div>

        </div>
      </section>

    </main>
  );
}