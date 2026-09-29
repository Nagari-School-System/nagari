import Navbar from "@/components/Navbar";
import HowItWorks from "@/components/HowItWorks";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const expectations = [
  {
    number: "01",
    title: "Understand your school",
    text: "We start by understanding your school's structure, current processes and areas you want to improve.",
  },
  {
    number: "02",
    title: "Explore the platform",
    text: "You'll see how Nagari brings different areas of school management into one organised environment.",
  },
  {
    number: "03",
    title: "Plan your setup",
    text: "Together, we can discuss the information, workflows and areas that matter most to your school.",
  },
];

export default function HowItWorksPage() {
  return (
    <main>
      <Navbar />

      <section className="bg-[#071F1A] px-6 pb-20 pt-32 lg:px-8 lg:pb-24 lg:pt-40">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
            How Nagari Works
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            A Simple Way to Get Started
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            From your first conversation with us to using Nagari in your
            school, the process is designed to be straightforward.
          </p>
        </div>
      </section>

      <HowItWorks />

      <section className="bg-[#F5F7F6] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              What To Expect
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#071F1A] sm:text-4xl">
              Start with a conversation about your school
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              Every school has its own structure and way of working. The
              starting point is understanding yours and showing where Nagari
              can fit into it.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {expectations.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm"
              >
                <span className="text-sm font-bold tracking-wider text-[#D4A72C]">
                  {item.number}
                </span>

                <h3 className="mt-5 text-xl font-bold text-[#071F1A]">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">{item.text}</p>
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