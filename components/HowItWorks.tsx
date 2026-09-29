const steps = [
  {
    number: "01",
    title: "Tell Us About Your School",
    description:
      "Get in touch with the Nagari team and tell us about your school's current processes, needs and areas you want to improve.",
  },
  {
    number: "02",
    title: "See Nagari in Action",
    description:
      "We walk you through the platform and show how Nagari can support the key areas of your school's day-to-day operations.",
  },
  {
    number: "03",
    title: "Set Up Your School",
    description:
      "Once your school is ready to proceed, Nagari can be configured around the school's operational requirements.",
  },
  {
    number: "04",
    title: "Manage With Nagari",
    description:
      "Bring important school activities together and give your team a more organised way to manage everyday operations.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
            How it works
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#071F1A] sm:text-4xl lg:text-5xl">
            From First Conversation to Everyday Management
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            Getting started with Nagari is designed to be straightforward,
            with the process centred around understanding your school's needs.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-16">
          {/* Connecting Line */}
          <div className="absolute left-[7%] right-[7%] top-7 hidden h-px bg-gray-200 lg:block" />

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#071F1A] text-sm font-bold text-[#D4A72C] shadow-md">
                  {step.number}
                </div>

                <h3 className="mt-6 text-xl font-bold text-[#071F1A]">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Message */}
        <div className="mt-16 rounded-2xl bg-[#071F1A] px-6 py-10 text-center sm:px-10">
          <p className="text-lg leading-8 text-gray-300">
            The goal is simple: help your school move from disconnected
            processes toward a more organised way of managing its operations.
          </p>
        </div>
      </div>
    </section>
  );
}