export default function ProductPreview() {
  const stats = [
    ["Students", "Student records"],
    ["Staff", "Staff management"],
    ["Attendance", "Daily tracking"],
    ["Finance", "Fees management"],
  ];

  const activities = [
    "Student records",
    "Academic information",
    "Attendance records",
    "Fee management",
  ];

  return (
    <section className="overflow-hidden bg-[#F5F7F6] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center animate-[fadeUp_0.7s_ease-out]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A72C] sm:text-sm sm:tracking-wider">
            One Organised Platform
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#071F1A] sm:text-4xl">
            See Your School From One Place
          </h2>

          <p className="mt-4 text-base leading-7 text-gray-600 sm:mt-5 sm:text-lg sm:leading-8">
            Nagari is designed to bring important school activities into one
            organised environment, giving school teams a clearer way to manage
            their day-to-day operations.
          </p>
        </div>

        {/* Product interface */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl animate-[fadeUp_0.8s_ease-out_0.15s_both] sm:mt-14">
          {/* Browser bar */}
          <div className="flex items-center gap-1.5 border-b border-gray-200 bg-gray-50 px-3 py-2.5 sm:gap-2 sm:px-4 sm:py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-300" />

            <div className="ml-2 flex-1 rounded-md bg-white px-2.5 py-1.5 text-[10px] text-gray-400 sm:ml-3 sm:px-3 sm:text-xs">
              nagari.school
            </div>
          </div>

          <div className="grid min-h-[520px] md:grid-cols-[210px_1fr] lg:min-h-[560px]">
            {/* Sidebar */}
            <aside className="hidden bg-[#071F1A] p-5 md:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4A72C]">
                  <span className="font-bold text-[#071F1A]">N</span>
                </div>

                <div>
                  <p className="font-bold text-white">Nagari</p>
                  <p className="text-[10px] text-gray-500">
                    School Management
                  </p>
                </div>
              </div>

              <nav className="mt-10 space-y-2">
                {[
                  "Dashboard",
                  "Students",
                  "Academics",
                  "Attendance",
                  "Finance",
                  "Communication",
                ].map((item, index) => (
                  <div
                    key={item}
                    className={`rounded-lg px-3 py-2.5 text-sm transition-all duration-300 ${
                      index === 0
                        ? "bg-white/10 font-medium text-white"
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </nav>
            </aside>

            {/* Dashboard */}
            <div className="bg-[#F5F7F6] p-3.5 sm:p-7 lg:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[10px] text-gray-500 sm:text-xs">
                    Nagari Platform
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-[#071F1A] sm:text-2xl">
                    School Overview
                  </h3>
                </div>

                <div className="w-fit rounded-lg border border-gray-200 bg-white px-3 py-2 text-[10px] font-medium text-gray-500 sm:px-4 sm:text-xs">
                  Academic Year
                </div>
              </div>

              {/* Stats */}
              <div className="mt-5 grid gap-2.5 sm:mt-7 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
                {stats.map(([label, description], index) => (
                  <div
                    key={label}
                    className="rounded-xl border border-gray-200 bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md active:scale-[0.99] animate-[fadeUp_0.5s_ease-out_both] sm:p-5"
                    style={{
                      animationDelay: `${250 + index * 70}ms`,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium text-gray-500 sm:text-sm">
                        {label}
                      </p>

                      <div className="h-2.5 w-2.5 rounded-full bg-[#D4A72C]" />
                    </div>

                    <p className="mt-3 text-sm font-bold text-[#071F1A] sm:mt-4 sm:text-base">
                      {description}
                    </p>

                    <p className="mt-1.5 text-[10px] text-gray-400 sm:mt-2 sm:text-xs">
                      Organised in Nagari
                    </p>
                  </div>
                ))}
              </div>

              {/* Activity + overview */}
              <div className="mt-5 grid gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                {/* Recent activity */}
                <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#071F1A]">
                        Recent Activity
                      </p>

                      <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
                        Overview of school activities
                      </p>
                    </div>

                    <span className="shrink-0 text-[10px] font-medium text-[#D4A72C] sm:text-xs">
                      View details
                    </span>
                  </div>

                  <div className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
                    {activities.map((activity, index) => (
                      <div
                        key={activity}
                        className="flex items-center gap-2.5 border-b border-gray-100 pb-3 last:border-0 last:pb-0 sm:gap-3 sm:pb-4 animate-[fadeUp_0.5s_ease-out_both]"
                        style={{
                          animationDelay: `${500 + index * 70}ms`,
                        }}
                      >
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#071F1A] text-[10px] font-bold text-[#D4A72C] sm:h-8 sm:w-8 sm:text-xs">
                          {index + 1}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-[#071F1A] sm:text-sm">
                            {activity}
                          </p>

                          <p className="mt-0.5 text-[10px] text-gray-400 sm:mt-1 sm:text-xs">
                            Managed within the school platform
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* School overview */}
                <div className="rounded-xl border border-gray-200 bg-[#071F1A] p-5 text-white transition-transform duration-300 hover:-translate-y-1 sm:p-6">
                  <p className="text-sm font-semibold text-[#D4A72C]">
                    School Overview
                  </p>

                  <h4 className="mt-2 text-xl font-bold sm:mt-3 sm:text-2xl">
                    Organised information.
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    Bring key school records and operations into a more
                    connected management environment.
                  </p>

                  <div className="mt-5 space-y-3 sm:mt-6">
                    {["Centralised", "Organised", "Connected"].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D4A72C] text-xs font-bold text-[#071F1A]">
                          ✓
                        </div>

                        <span className="text-sm text-gray-300">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="mt-5 rounded-lg border border-dashed border-gray-300 bg-white px-3 py-2.5 text-center sm:mt-6 sm:px-4 sm:py-3">
                <p className="text-[10px] leading-5 text-gray-400 sm:text-xs">
                  Product interface shown for presentation purposes. Actual
                  Nagari product screenshots will be added here.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}