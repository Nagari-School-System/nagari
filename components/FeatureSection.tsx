import FeatureCard from "@/components/FeatureCard";

const features = [
  {
    title: "Student Management",
    description:
      "Keep student information organised and easily accessible throughout the school.",
    icon: "🎓",
  },
  {
    title: "Staff Management",
    description:
      "Manage staff information and keep important staff records organised.",
    icon: "👥",
  },
  {
    title: "Attendance",
    description:
      "Record and monitor student attendance to give schools a clearer view of attendance patterns.",
    icon: "✓",
  },
  {
    title: "Academics & Results",
    description:
      "Manage academic information, assessments and student results in one organised system.",
    icon: "📚",
  },
  {
    title: "Fees & Finance",
    description:
      "Keep school fee and financial records organised for easier administrative management.",
    icon: "₦",
  },
  {
    title: "Communication",
    description:
      "Support communication between the school, students, parents and other members of the school community.",
    icon: "💬",
  },
  {
    title: "Timetable",
    description:
      "Organise class schedules and timetables so academic activities are easier to coordinate.",
    icon: "📅",
  },
  {
    title: "Examinations",
    description:
      "Organise examination schedules and related academic activities more efficiently.",
    icon: "📝",
  },
  {
    title: "Human Resources",
    description:
      "Keep HR information organised and support the management of school personnel.",
    icon: "🏢",
  },
  {
    title: "Library",
    description:
      "Organise library resources and related records to make school library management easier.",
    icon: "📖",
  },
  {
    title: "Transport",
    description:
      "Support the organisation and management of school transportation activities.",
    icon: "🚌",
  },
  {
    title: "Asset Management",
    description:
      "Keep track of important school assets and maintain better visibility over resources.",
    icon: "🏫",
  },
];

export default function FeatureSection() {
  return (
    <section className="bg-[#F5F7F6] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
            What Nagari offers
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#071F1A] sm:text-4xl lg:text-5xl">
            Everything Your School Needs
          </h2>

          <p className="mt-5 text-lg leading-8 text-gray-600">
            From students and academics to finance, communication and school
            resources, Nagari brings important areas of school management
            together.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-2xl border border-[#123B32]/10 bg-white p-8 text-center shadow-sm sm:p-10">
          <h3 className="text-2xl font-bold text-[#071F1A]">
            One platform for your school's operations
          </h3>

          <p className="mx-auto mt-3 max-w-2xl leading-7 text-gray-600">
            Explore how Nagari can bring the different parts of your school
            together in a more organised environment.
          </p>

          <a
            href="/contact"
            className="mt-6 inline-flex rounded-lg bg-[#071F1A] px-6 py-3 font-semibold text-white transition hover:bg-[#123B32]"
          >
            Request a Demo
          </a>
        </div>
      </div>
    </section>
  );
}