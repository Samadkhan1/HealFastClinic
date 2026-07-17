export default function ServicesSection() {
  const services = [
    {
      title: "Gynecology & Obstetrics",
      description:
        "Complete women’s healthcare including pregnancy care, menstrual disorders, fertility consultation, and maternal health support.",
      highlight: "Expert Female Specialists",
    },
    {
      title: "Pediatrics",
      description:
        "Comprehensive child healthcare including newborn care, vaccinations, growth monitoring, and illness treatment.",
      highlight: "Child Care Specialists",
    },
    {
      title: "General Surgery",
      description:
        "Advanced surgical consultation and procedures including laparoscopic and minor/major surgeries.",
      highlight: "Modern Surgical Care",
    },
    {
      title: "Psychology & Mental Health",
      description:
        "Professional mental health support for stress, anxiety, depression, and behavioral therapy sessions.",
      highlight: "Confidential Therapy",
    },
    {
      title: "General Medical Consultation",
      description:
        "Diagnosis and treatment of common health issues with experienced doctors and PMDC verified specialists.",
      highlight: "Trusted Doctors",
    },
    {
      title: "Online Appointment Booking",
      description:
        "Easy and fast appointment booking system for in-clinic consultations with available doctors.",
      highlight: "24/7 Booking Support",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900">
            Our Medical Services
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Islamabad Health Services provides specialized healthcare across multiple departments
            with experienced PMDC verified doctors.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="text-sm font-semibold text-blue-700 mb-2">
                {service.highlight}
              </div>

              <h3 className="text-xl font-semibold text-gray-900">
                {service.title}
              </h3>

              <p className="mt-3 text-gray-600 leading-relaxed">
                {service.description}
              </p>

              <div className="mt-5">
                <a href="/doctors" className="text-sm font-medium text-blue-600 hover:text-blue-800">
                  View Doctors →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}