import Navbar from "@/components/Navbar";
import About from "@/components/About";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const principles = [
  {
    number: "01",
    title: "Organisation",
    text: "Important school information should be structured and easy to work with.",
  },
  {
    number: "02",
    title: "Visibility",
    text: "The right people should be able to understand what is happening across the school.",
  },
  {
    number: "03",
    title: "Coordination",
    text: "Different parts of school operations should work together rather than remain isolated.",
  },
  {
    number: "04",
    title: "Efficiency",
    text: "Better organisation can help schools spend less time dealing with disconnected processes.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      <section className="bg-[#071F1A] px-6 pb-20 pt-32 lg:px-8 lg:pb-24 lg:pt-40">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
            About Nagari
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Building Better Schools
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            Nagari is built around a simple idea: school management should be
            more organised, connected and easier to understand.
          </p>
        </div>
      </section>

      <About />

      <section className="bg-[#F5F7F6] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              Our Approach
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#071F1A] sm:text-4xl">
              Designed around how schools actually operate
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Nagari focuses on bringing the different parts of school
              management into a clearer and more connected experience.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-gray-200 bg-white p-7"
              >
                <span className="text-sm font-bold tracking-wider text-[#D4A72C]">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-[#071F1A]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />

      <Footer />
    </main>
  );
}