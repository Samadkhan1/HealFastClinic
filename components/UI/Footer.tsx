"use client";

import { Phone, Mail, MapPin, Globe, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[rgba(61,77,201,0.95)] text-white overflow-hidden">

      {/* glow background */}
      <div className="absolute -top-40 -left-40 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 py-16">

        {/* GRID */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-10">

          {/* ABOUT */}
          <div>
            <h2 className="text-xl font-bold">
              Islamabad Health Services
            </h2>
            <p className="mt-4 text-white/80 text-sm leading-relaxed">
              Modern multi-specialty hospital providing expert healthcare
              with PMDC-verified doctors and advanced facilities.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-white/80 text-sm">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Doctors</li>
              <li className="hover:text-white cursor-pointer">Services</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>

            <div className="space-y-3 text-white/80 text-sm">

              <div className="flex items-center gap-2">
                <MapPin size={16} />
                Islamabad, Pakistan
              </div>

              <div className="flex items-center gap-2">
                <Phone size={16} />
                +92 300 1234567
              </div>

              <div className="flex items-center gap-2">
                <Mail size={16} />
                info@hospital.com
              </div>

            </div>
          </div>

          {/* SOCIAL */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Social</h3>

            <div className="flex gap-3">

              <div className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition cursor-pointer">
                <Globe size={18} />
              </div>

              <div className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition cursor-pointer">
                <Share2 size={18} />
              </div>

              <div className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition cursor-pointer">
                <Phone size={18} />
              </div>

            </div>

            <p className="mt-5 text-white/70 text-sm">
              Follow us for healthcare updates.
            </p>
          </div>
        </div>

        {/* bottom bar */}
        <div className="border-t border-white/20 mt-12 pt-6 text-center text-sm text-white/70">
          © {new Date().getFullYear()} Islamabad Health Services
        </div>

      </div>
    </footer>
  );
}