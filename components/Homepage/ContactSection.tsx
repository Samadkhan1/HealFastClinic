"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";

interface FormData {
  name: string;
  phone: string;
  email: string;
  message: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const subject = `New Contact Form Submission from ${formData.name}`;

    const body = `
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}

Message:
${formData.message}
    `;

    window.location.href = `mailto:YOUR_EMAIL@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="w-full bg-white py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* ================= HEADING ================= */}
        <div className="mb-8">
          <span className="text-[#3d4dc9] font-semibold uppercase tracking-[2px] text-xs sm:text-sm">
            Contact Us
          </span>

          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-black">
            Get In Touch
          </h2>

          <div className="w-16 h-[3px] bg-[#3d4dc9] mt-3 rounded-full" />
        </div>

        {/* ================= MAIN GRID ================= */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
          {/* ================= FORM ================= */}
          <div className="bg-[#f7f8fc] rounded-2xl shadow-sm p-5 sm:p-6 lg:p-7">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >
              {/* Name + Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="h-[48px] w-full rounded-lg border border-gray-200 bg-white px-4 text-sm outline-none transition-all duration-300 focus:border-[#3d4dc9]"
                />

                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="h-[48px] w-full rounded-lg border border-gray-200 bg-white px-4 text-sm outline-none transition-all duration-300 focus:border-[#3d4dc9]"
                />
              </div>

              {/* Email */}
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="h-[48px] w-full rounded-lg border border-gray-200 bg-white px-4 text-sm outline-none transition-all duration-300 focus:border-[#3d4dc9]"
              />

              {/* Message */}
              <textarea
                name="message"
                placeholder="Write Your Message..."
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-200 bg-white p-4 text-sm outline-none resize-none transition-all duration-300 focus:border-[#3d4dc9]"
              />

              {/* Button */}
              <button
                type="submit"
                className="h-[50px] rounded-lg bg-[#3d4dc9] hover:bg-[#2e3cb0] text-white text-sm font-medium uppercase tracking-[1px] transition-all duration-300"
              >
                Send Message
              </button>
            </form>

            {/* ================= CONTACT INFO ================= */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Location */}
              <div className="bg-[#f7f8fc] rounded-xl p-4 flex items-start gap-3">
                <div className="min-w-[40px] h-10 rounded-full bg-[#3d4dc9]/10 flex items-center justify-center">
                  <MapPin className="text-[#3d4dc9] w-4 h-4" />
                </div>

                <div>
                  <h4 className="font-semibold text-black text-sm">
                    Location
                  </h4>

                  <p className="text-gray-600 text-xs mt-1 leading-relaxed">
                    Islamabad, Pakistan
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="bg-[#f7f8fc] rounded-xl p-4 flex items-start gap-3">
                <div className="min-w-[40px] h-10 rounded-full bg-[#3d4dc9]/10 flex items-center justify-center">
                  <Phone className="text-[#3d4dc9] w-4 h-4" />
                </div>

                <div>
                  <h4 className="font-semibold text-black text-sm">
                    Phone
                  </h4>

                  <p className="text-gray-600 text-xs mt-1 leading-relaxed">
                    +92 300 0000000
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="bg-[#f7f8fc] rounded-xl p-4 flex items-start gap-3">
                <div className="min-w-[40px] h-10 rounded-full bg-[#3d4dc9]/10 flex items-center justify-center">
                  <Mail className="text-[#3d4dc9] w-4 h-4" />
                </div>

                <div>
                  <h4 className="font-semibold text-black text-sm">
                    Email
                  </h4>

                  <p className="text-gray-600 text-xs mt-1 break-all leading-relaxed">
                    info@gmail.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= MAP ================= */}
          <div className="rounded-2xl overflow-hidden shadow-sm h-[350px] sm:h-[400px] lg:h-full min-h-[350px]">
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
  );
}