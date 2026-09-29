export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#071F1A]">
      <div className="absolute inset-0">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#D4A72C]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#123B32] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-36 lg:px-8 lg:pb-28 lg:pt-44">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#D4A72C]" />
              <span className="text-sm font-medium text-gray-300">
                School Management, Simplified
              </span>
            </div>

            <h1 className="mt-7 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Build a More{" "}
              <span className="text-[#D4A72C]">Organised School</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
              Nagari brings important academic and administrative activities
              together in one organised school management platform.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="/contact"
                className="rounded-lg bg-[#D4A72C] px-7 py-3.5 text-center font-semibold text-[#071F1A] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#E5BB4D]"
              >
                Request a Demo
              </a>

              <a
                href="/features"
                className="rounded-lg border border-white/15 px-7 py-3.5 text-center font-semibold text-white transition hover:border-[#D4A72C] hover:text-[#D4A72C]"
              >
                Explore Features
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                "Student Management",
                "Academic Management",
                "School Operations",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#D4A72C] text-xs font-bold text-[#071F1A]">
                    ✓
                  </div>

                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-[#D4A72C]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl">
              <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-300" />

                <div className="ml-3 flex-1 rounded-md bg-white px-3 py-1.5 text-xs text-gray-400">
                  nagari.school
                </div>
              </div>

              <div className="grid min-h-[460px] grid-cols-[82px_1fr]">
                <div className="bg-[#071F1A] p-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4A72C]">
                    <span className="font-bold text-[#071F1A]">N</span>
                  </div>

                  <div className="mt-8 space-y-4">
                    {[1, 2, 3, 4, 5].map((item) => (
                      <div
                        key={item}
                        className={`mx-auto h-8 w-8 rounded-lg ${
                          item === 1 ? "bg-white/15" : "bg-white/5"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="bg-[#F5F7F6] p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">Nagari Platform</p>
                      <h2 className="mt-1 text-xl font-bold text-[#071F1A]">
                        School Management
                      </h2>
                    </div>

                    <div className="h-9 w-9 rounded-full bg-[#D4A72C]" />
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {[
                      ["Students", "Student records"],
                      ["Academics", "Results & records"],
                      ["Attendance", "Daily tracking"],
                      ["Finance", "Fees management"],
                    ].map(([label, description]) => (
                      <div
                        key={label}
                        className="rounded-xl border border-gray-200 bg-white p-4"
                      >
                        <p className="text-sm font-semibold text-[#071F1A]">
                          {label}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {description}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-xl border border-gray-200 bg-white p-4">
                    <p className="text-sm font-semibold text-[#071F1A]">
                      School Operations
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Manage important areas from one place
                    </p>

                    <div className="mt-4 space-y-3">
                      {[
                        "Student records updated",
                        "Academic information organised",
                        "Attendance records managed",
                      ].map((activity) => (
                        <div
                          key={activity}
                          className="flex items-center gap-3"
                        >
                          <div className="h-2 w-2 rounded-full bg-[#D4A72C]" />
                          <span className="text-xs text-gray-500">
                            {activity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-white/10 bg-[#123B32] px-5 py-4 shadow-xl sm:block">
              <p className="text-xs text-gray-400">Built for</p>
              <p className="mt-1 font-semibold text-white">
                Modern School Management
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}