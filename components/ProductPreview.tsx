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
    <section className="bg-[#F5F7F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
            One Organised Platform
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#071F1A] sm:text-4xl">
            See Your School From One Place
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            Nagari is designed to bring important school activities into one
            organised environment, giving school teams a clearer way to manage
            their day-to-day operations.
          </p>
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
          <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-50 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-300" />

            <div className="ml-3 flex-1 rounded-md bg-white px-3 py-1.5 text-xs text-gray-400">
              nagari.school
            </div>
          </div>

          <div className="grid min-h-[560px] md:grid-cols-[210px_1fr]">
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
                    className={`rounded-lg px-3 py-2.5 text-sm ${
                      index === 0
                        ? "bg-white/10 font-medium text-white"
                        : "text-gray-400"
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </nav>
            </aside>

            <div className="bg-[#F5F7F6] p-5 sm:p-7 lg:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs text-gray-500">Nagari Platform</p>
                  <h3 className="mt-1 text-2xl font-bold text-[#071F1A]">
                    School Overview
                  </h3>
                </div>

                <div className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-500">
                  Academic Year
                </div>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map(([label, description]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-gray-200 bg-white p-5"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-gray-500">
                        {label}
                      </p>

                      <div className="h-2.5 w-2.5 rounded-full bg-[#D4A72C]" />
                    </div>

                    <p className="mt-4 text-base font-bold text-[#071F1A]">
                      {description}
                    </p>

                    <p className="mt-2 text-xs text-gray-400">
                      Organised in Nagari
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
                <div className="rounded-xl border border-gray-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#071F1A]">
                        Recent Activity
                      </p>

                      <p className="mt-1 text-xs text-gray-400">
                        Overview of school activities
                      </p>
                    </div>

                    <span className="text-xs font-medium text-[#D4A72C]">
                      View details
                    </span>
                  </div>

                  <div className="mt-5 space-y-4">
                    {activities.map((activity, index) => (
                      <div
                        key={activity}
                        className="flex items-center gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#071F1A] text-xs font-bold text-[#D4A72C]">
                          {index + 1}
                        </div>

                        <div>
                          <p className="text-sm font-medium text-[#071F1A]">
                            {activity}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            Managed within the school platform
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-gray-200 bg-[#071F1A] p-6 text-white">
                  <p className="text-sm font-semibold text-[#D4A72C]">
                    School Overview
                  </p>

                  <h4 className="mt-3 text-2xl font-bold">
                    Organised information.
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    Bring key school records and operations into a more
                    connected management environment.
                  </p>

                  <div className="mt-6 space-y-3">
                    {[
                      "Centralised",
                      "Organised",
                      "Connected",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#D4A72C] text-xs font-bold text-[#071F1A]">
                          ✓
                        </div>

                        <span className="text-sm text-gray-300">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-dashed border-gray-300 bg-white px-4 py-3 text-center">
                <p className="text-xs leading-5 text-gray-400">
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