export default function Hero() {
  const highlights = [
    "Student Management",
    "Academic Management",
    "School Operations",
  ];

  const dashboardItems = [
    ["Students", "Student records"],
    ["Academics", "Results & records"],
    ["Attendance", "Daily tracking"],
    ["Finance", "Fees management"],
  ];

  const activities = [
    "Student records updated",
    "Academic information organised",
    "Attendance records managed",
  ];

  return (
    <section className="relative overflow-hidden bg-[#071F1A]">
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-72 w-72 rounded-full bg-[#D4A72C]/10 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute -bottom-40 -left-32 h-72 w-72 rounded-full bg-[#123B32] blur-3xl sm:h-96 sm:w-96" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-8 lg:pb-28 lg:pt-44">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Hero copy */}
          <div className="animate-[fadeUp_0.7s_ease-out]">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 backdrop-blur-sm transition-transform duration-300 hover:scale-[1.02] sm:px-4 sm:py-2">
              <span className="h-2 w-2 rounded-full bg-[#D4A72C] shadow-[0_0_12px_rgba(212,167,44,0.5)]" />
              <span className="text-xs font-medium text-gray-300 sm:text-sm">
                School Management, Simplified
              </span>
            </div>

            <h1 className="mt-6 max-w-3xl text-[2.65rem] font-bold leading-[1.08] tracking-tight text-white sm:mt-7 sm:text-5xl lg:text-6xl">
              Build a More{" "}
              <span className="text-[#D4A72C]">Organised School</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-gray-300 sm:mt-6 sm:text-lg sm:leading-8">
              Nagari brings important academic and administrative activities
              together in one organised school management platform.
            </p>

            {/* CTA buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <a
                href="/contact"
                className="rounded-lg bg-[#D4A72C] px-7 py-3.5 text-center font-semibold text-[#071F1A] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#E5BB4D] hover:shadow-xl active:translate-y-0 active:scale-[0.98]"
              >
                Request a Demo
              </a>

              <a
                href="/features"
                className="rounded-lg border border-white/15 px-7 py-3.5 text-center font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4A72C] hover:text-[#D4A72C] active:scale-[0.98]"
              >
                Explore Features
              </a>
            </div>

            {/* Highlights */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {highlights.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center gap-2 animate-[fadeUp_0.6s_ease-out_both]"
                  style={{
                    animationDelay: `${350 + index * 100}ms`,
                  }}
                >
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D4A72C] text-xs font-bold text-[#071F1A]">
                    ✓
                  </div>

                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Product preview */}
          <div className="relative animate-[fadeUp_0.8s_ease-out_0.15s_both]">
            <div className="absolute -inset-4 rounded-[2rem] bg-[#D4A72C]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl transition-transform duration-500 hover:-translate-y-1">
              {/* Browser bar */}
              <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-3 py-2.5 sm:px-4 sm:py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-300" />

                <div className="ml-2 flex-1 rounded-md bg-white px-2.5 py-1.5 text-[10px] text-gray-400 sm:ml-3 sm:px-3 sm:text-xs">
                  nagari.school
                </div>
              </div>

              {/* Dashboard */}
              <div className="grid min-h-[380px] grid-cols-[58px_1fr] sm:min-h-[460px] sm:grid-cols-[82px_1fr]">
                {/* Sidebar */}
                <div className="bg-[#071F1A] p-2.5 sm:p-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D4A72C] sm:h-10 sm:w-10 sm:rounded-xl">
                    <span className="text-sm font-bold text-[#071F1A] sm:text-base">
                      N
                    </span>
                  </div>

                  <div className="mt-7 space-y-3 sm:mt-8 sm:space-y-4">
                    {[1, 2, 3, 4, 5].map((item) => (
                      <div
                        key={item}
                        className={`mx-auto h-7 w-7 rounded-lg transition-colors sm:h-8 sm:w-8 ${
                          item === 1 ? "bg-white/15" : "bg-white/5"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Main dashboard */}
                <div className="bg-[#F5F7F6] p-3 sm:p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] text-gray-500 sm:text-xs">
                        Nagari Platform
                      </p>

                      <h2 className="mt-1 text-base font-bold text-[#071F1A] sm:text-xl">
                        School Management
                      </h2>
                    </div>

                    <div className="h-7 w-7 shrink-0 rounded-full bg-[#D4A72C] sm:h-9 sm:w-9" />
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:gap-3">
                    {dashboardItems.map(([label, description]) => (
                      <div
                        key={label}
                        className="rounded-lg border border-gray-200 bg-white p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm sm:rounded-xl sm:p-4"
                      >
                        <p className="text-xs font-semibold text-[#071F1A] sm:text-sm">
                          {label}
                        </p>

                        <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                          {description}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 rounded-lg border border-gray-200 bg-white p-3 sm:mt-5 sm:rounded-xl sm:p-4">
                    <p className="text-xs font-semibold text-[#071F1A] sm:text-sm">
                      School Operations
                    </p>

                    <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
                      Manage important areas from one place
                    </p>

                    <div className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">
                      {activities.map((activity) => (
                        <div
                          key={activity}
                          className="flex items-center gap-2 sm:gap-3"
                        >
                          <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A72C] sm:h-2 sm:w-2" />

                          <span className="text-[10px] text-gray-500 sm:text-xs">
                            {activity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating label */}
            <div className="absolute -bottom-4 -left-3 hidden rounded-xl border border-white/10 bg-[#123B32] px-4 py-3 shadow-xl sm:block sm:px-5 sm:py-4">
              <p className="text-xs text-gray-400">Built for</p>

              <p className="mt-1 text-sm font-semibold text-white">
                Modern School Management
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}