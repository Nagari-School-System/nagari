const principles = [
  {
    number: "01",
    title: "Organisation",
    description:
      "Bring important school information and activities together in a structured environment.",
  },
  {
    number: "02",
    title: "Visibility",
    description:
      "Give school administrators a clearer view of the activities and information they need to manage.",
  },
  {
    number: "03",
    title: "Coordination",
    description:
      "Connect different areas of school operations instead of relying on disconnected processes.",
  },
  {
    number: "04",
    title: "Efficiency",
    description:
      "Help schools manage everyday administrative and academic activities with less unnecessary complexity.",
  },
];

export default function About() {
  return (
    <section className="bg-[#071F1A] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              About Nagari
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Built Around the Real Needs of Schools
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-300">
              Nagari is a school management platform designed to help schools
              bring important academic and administrative activities together
              in one organised environment.
            </p>

            <p className="mt-5 leading-7 text-gray-400">
              Schools manage many moving parts every day. Nagari is designed
              to give those activities a more structured place to live,
              helping school teams manage information and operations more
              effectively.
            </p>

            <a
              href="/features"
              className="mt-8 inline-flex rounded-lg bg-[#D4A72C] px-6 py-3 font-semibold text-[#071F1A] transition hover:bg-[#E5BB4D]"
            >
              Explore Nagari
            </a>
          </div>

          {/* Principles */}
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((principle) => (
              <div
                key={principle.number}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-[#D4A72C]/30 hover:bg-white/[0.07]"
              >
                <div className="text-3xl font-bold text-[#D4A72C]">
                  {principle.number}
                </div>

                <h3 className="mt-4 text-lg font-semibold text-white">
                  {principle.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-400">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}