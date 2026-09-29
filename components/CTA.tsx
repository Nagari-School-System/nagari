export default function CTA() {
  return (
    <section className="bg-[#F5F7F6] py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-[#123B32] px-6 py-14 text-center shadow-xl sm:px-10 lg:px-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
            Get started with Nagari
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to See What Nagari Can Do for Your School?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-300">
            Request a demonstration and discover how Nagari can help your
            school bring important operations together in one organised
            platform.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="/contact"
              className="w-full rounded-lg bg-[#D4A72C] px-7 py-3.5 font-semibold text-[#071F1A] transition hover:bg-[#E5BB4D] sm:w-auto"
            >
              Request a Demo
            </a>

            <a
              href="/features"
              className="w-full rounded-lg border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-[#D4A72C] hover:text-[#D4A72C] sm:w-auto"
            >
              Explore Features
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}