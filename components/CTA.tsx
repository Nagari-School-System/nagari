export default function CTA() {
  return (
    <section className="overflow-hidden bg-[#F5F7F6] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#123B32] px-5 py-10 text-center shadow-xl transition-transform duration-500 hover:-translate-y-1 sm:px-10 sm:py-14 lg:px-16 lg:py-16 animate-[fadeUp_0.7s_ease-out]">
          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[#D4A72C]/10 blur-3xl sm:h-72 sm:w-72" />
          <div className="pointer-events-none absolute -bottom-28 -left-24 h-56 w-56 rounded-full bg-[#071F1A]/50 blur-3xl sm:h-72 sm:w-72" />

          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A72C] sm:text-sm sm:tracking-wider">
              Get started with Nagari
            </p>

            <h2 className="mx-auto mt-4 max-w-3xl text-2xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to See What Nagari Can Do for Your School?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-gray-300 sm:mt-5 sm:text-lg sm:leading-8">
              Request a demonstration and discover how Nagari can help your
              school bring important operations together in one organised
              platform.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <a
                href="/contact"
                className="w-full rounded-lg bg-[#D4A72C] px-7 py-3.5 text-sm font-semibold text-[#071F1A] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#E5BB4D] hover:shadow-lg active:translate-y-0 active:scale-[0.98] sm:w-auto sm:text-base"
              >
                Request a Demo
              </a>

              <a
                href="/features"
                className="w-full rounded-lg border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4A72C] hover:text-[#D4A72C] active:scale-[0.98] sm:w-auto sm:text-base"
              >
                Explore Features
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}