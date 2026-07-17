import BackButton from "@/components/UI/BackButton";
import doctors from "@/data/doctors.json";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function DoctorDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const doctor = doctors.find((d: any) => d.slug === slug);

  if (!doctor) return notFound();

  return (
    <main className="min-h-screen bg-gradient-to-b from-[rgba(52,71,213,0.92)] to-white">

              <BackButton/>

      {/* HERO */}
      <section className="relative py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 items-center">

          <div className="flex justify-center">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-48 h-48 rounded-3xl object-cover border-4 border-white shadow-xl"
              />
          </div>

          <div className="md:col-span-2 space-y-3">

            <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold">
              {doctor.verified ? "PMDC Verified" : "Doctor"}
            </span>

            <h1 className="text-4xl font-bold text-white">
              {doctor.name}
            </h1>

            <p className="text-white/90 text-lg">
              {doctor.specialty}
            </p>

            <p className="text-white/80">
              {Array.isArray(doctor.qualification)
                ? doctor.qualification.join(", ")
                : doctor.qualification}
            </p>

            <div className="flex gap-4 text-white/90 text-sm mt-4">
              <span>📍 {doctor.location}</span>
              <span>⏱ {doctor.experience}</span>
              <span>⭐ {doctor.patientSatisfaction}</span>
            </div>

            <h2 className="mt-6 text-2xl font-bold text-white">
              {doctor.fee}
            </h2>

          </div>
        </div>
      </section>

      {/* BODY */}
      <section className="pb-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">

          {/* LEFT */}
          <div className="md:col-span-2 space-y-6">

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold text-xl mb-3">Qualifications</h3>
              {doctor.qualificationsDetail?.map((q: any, i: number) => (
                <p key={i} className="border-b py-2">
                  <strong>{q.degree}</strong> — {q.institute}
                </p>
              ))}
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold text-xl mb-3">Services</h3>
              <div className="flex flex-wrap gap-2">
                {doctor.services?.map((s: string, i: number) => (
                  <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold text-xl mb-3">Diseases</h3>
              <div className="flex flex-wrap gap-2">
                {doctor.diseases?.map((d: string, i: number) => (
                  <span key={i} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                    {d}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT */}
          <div className="space-y-6">

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold text-xl mb-3">Clinic Timings</h3>
              {doctor.timings &&
                Object.entries(doctor.timings).map(([day, time]) => (
                  <div key={day} className="flex justify-between border-b py-1 text-sm">
                    <span>{day}</span>
                    <span>{time as string}</span>
                  </div>
                ))}
            </div>

            <div className="bg-[rgba(61,77,201,0.95)] text-white p-6 rounded-2xl">
              <h3 className="font-bold text-lg">Book Appointment</h3>
              <p className="text-white/80 text-sm mt-2">
                Call clinic to confirm booking
              </p>

              <p className="mt-4 text-sm">📞 {doctor.contactNumber}</p>
              <p className="text-sm">🏥 {doctor.hospital}</p>

              <button className="mt-5 w-full bg-white text-[rgba(61,77,201,0.95)] py-2 rounded-lg font-semibold">
                Book Appointment
              </button>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}