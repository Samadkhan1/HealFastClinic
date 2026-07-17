"use client";

export default function AboutSection() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
        {/* LEFT CONTENT */}
        <div>
          <h2 className="mt-5 text-3xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Islamabad
            <span className="text-[rgba(61,77,201,0.95)]"> Health </span>
            Services
          </h2>

          {/* SHORT DESCRIPTION */}
          <p className="mt-6 text-gray-600 leading-relaxed">
            Islamabad Health Services is a modern multi-specialty hospital in
            Naval Anchorage, Islamabad, offering expert care in Gynecology,
            Pediatrics, Surgery, Psychology, and General Medicine with
            PMDC-verified doctors.
          </p>
          <p className="mt-2 text-gray-600 leading-relaxed">
            We are committed to providing patient-centered healthcare with a
            focus on accurate diagnosis, effective treatment, and long-term
            wellness. Our experienced medical team ensures every patient
            receives personalized attention in a safe, comfortable, and
            well-equipped clinical environment.
          </p>

          {/* BUTTONS */}
          <div className="mt-10 flex items-center gap-4">
            <button className="px-6 py-3 rounded-xl bg-[rgba(61,77,201,0.95)] text-white font-medium hover:opacity-90 transition">
              Book Appointment
            </button>

            <button className="px-6 py-3 rounded-xl border border-[rgba(61,77,201,0.3)] text-[rgba(61,77,201,0.95)] font-medium hover:bg-[rgba(61,77,201,0.05)] transition">
              Read More
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100">
            <img
              src="https://images.unsplash.com/photo-1624727828489-a1e03b79bba8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D"
              alt="Hospital"
              className="w-full h-[420px] object-cover"
            />
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-6 -left-6 bg-white shadow-lg rounded-2xl p-5 border border-gray-100">
            <p className="text-sm text-gray-500">Naval Anchorage</p>
            <p className="text-lg font-semibold text-gray-900">
              Islamabad Health Services
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
