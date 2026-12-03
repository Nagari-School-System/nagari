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
    <section className="overflow-hidden bg-white py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center animate-[fadeUp_0.7s_ease-out]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A72C] sm:text-sm sm:tracking-wider">
            How it works
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#071F1A] sm:text-4xl lg:text-5xl">
            From First Conversation to Everyday Management
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600 sm:mt-5 sm:text-lg sm:leading-8">
            Getting started with Nagari is designed to be straightforward,
            with the process centred around understanding your school&apos;s needs.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-10 sm:mt-14 lg:mt-16">
          {/* Desktop Connecting Line */}
          <div className="absolute left-[8%] right-[8%] top-7 hidden h-px bg-gray-200 lg:block" />

          <div className="grid gap-8 sm:gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="group relative animate-[fadeUp_0.6s_ease-out_both]"
                style={{
                  animationDelay: `${200 + index * 100}ms`,
                }}
              >
                {/* Step Number */}
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#071F1A] text-sm font-bold text-[#D4A72C] shadow-md transition-all duration-300 group-hover:scale-105 group-hover:bg-[#123B32] group-hover:shadow-lg">
                  {step.number}
                </div>

                {/* Mobile/Tablet Connector */}
                {index < steps.length - 1 && (
                  <div className="absolute left-[27px] top-14 hidden h-[calc(100%+2rem)] w-px bg-gray-200 md:block lg:hidden" />
                )}

                <h3 className="mt-5 text-lg font-bold leading-6 text-[#071F1A] transition-colors duration-300 group-hover:text-[#123B32] sm:mt-6 sm:text-xl">
                  {step.title}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-gray-600 sm:mt-3 sm:text-base sm:leading-7">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Message */}
        <div className="mt-10 rounded-2xl bg-[#071F1A] px-5 py-8 text-center shadow-lg transition-transform duration-500 hover:-translate-y-1 animate-[fadeUp_0.7s_ease-out_0.4s_both] sm:mt-16 sm:px-10 sm:py-10">
          <p className="mx-auto max-w-4xl text-base leading-7 text-gray-300 sm:text-lg sm:leading-8">
            The goal is simple: help your school move from disconnected
            processes toward a more organised way of managing its operations.
          </p>
        </div>
      </div>
    </section>
  );
}
