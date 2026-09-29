import Navbar from "@/components/Navbar";
import FeatureSection from "@/components/FeatureSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const categories = [
  {
    number: "01",
    title: "People & Records",
    description:
      "Keep essential information about students and staff organised and accessible.",
    items: ["Student Management", "Staff Management", "Human Resources"],
  },
  {
    number: "02",
    title: "Academic Operations",
    description:
      "Support the academic processes that keep teaching, learning and assessment organised.",
    items: ["Academics & Results", "Timetable", "Examinations"],
  },
  {
    number: "03",
    title: "School Administration",
    description:
      "Bring important administrative activities into a more connected management environment.",
    items: ["Attendance", "Fees & Finance", "Communication"],
  },
  {
    number: "04",
    title: "Supporting Operations",
    description:
      "Manage additional areas that contribute to the everyday running of a school.",
    items: ["Library", "Transport", "Asset Management"],
  },
];

export default function FeaturesPage() {
  return (
    <main>
      <Navbar />

      <section className="bg-[#071F1A] px-6 pb-20 pt-32 lg:px-8 lg:pb-24 lg:pt-40">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
            Nagari Features
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Everything Your School Needs
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            From student records and academics to finance and school
            operations, Nagari brings important areas of school management
            together.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {categories.map((category) => (
              <div
                key={category.number}
                className="rounded-2xl border border-gray-200 bg-[#F5F7F6] p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lg lg:p-8"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="text-xs font-bold tracking-[0.2em] text-[#D4A72C]">
                      {category.number}
                    </p>

                    <h2 className="mt-3 text-2xl font-bold text-[#071F1A]">
                      {category.title}
                    </h2>
                  </div>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071F1A] text-sm font-bold text-[#D4A72C]">
                    N
                  </div>
                </div>

                <p className="mt-4 leading-7 text-gray-600">
                  {category.description}
                </p>

                <div className="mt-6 space-y-3">
                  {category.items.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D4A72C] text-xs font-bold text-[#071F1A]">
                        ✓
                      </div>
                      <span className="text-sm font-medium text-[#071F1A]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FeatureSection />

      <CTA />

      <Footer />
    </main>
  );
}