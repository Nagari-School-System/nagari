const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/features" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "About", href: "/about" },
];

const phoneNumbers = [
  "08109198446",
  "07043880174",
  "08063732445",
];

export default function Footer() {
  return (
    <footer className="bg-[#071F1A] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div className="max-w-md">
            <a href="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4A72C]">
                <span className="text-xl font-bold text-[#071F1A]">N</span>
              </div>

              <div>
                <div className="text-xl font-bold">Nagari</div>

                <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-gray-400">
                  Building Better Schools
                </div>
              </div>
            </a>

            <p className="mt-6 leading-7 text-gray-400">
              A school management platform designed to help schools organise
              their academic and administrative operations.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              Explore
            </h3>

            <div className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-sm text-gray-400 transition hover:text-white"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              Contact
            </h3>

            <div className="mt-5 space-y-3">
              {phoneNumbers.map((number) => (
                <a
                  key={number}
                  href={`tel:${number}`}
                  className="block text-sm text-gray-400 transition hover:text-white"
                >
                  {number}
                </a>
              ))}

              <a
                href="mailto:nagarischoolsystem@gmail.com"
                className="block break-all text-sm text-gray-400 transition hover:text-white"
              >
                nagarischoolsystem@gmail.com
              </a>
            </div>

            <a
              href="/contact"
              className="mt-6 inline-block rounded-lg bg-[#D4A72C] px-5 py-2.5 text-sm font-semibold text-[#071F1A] transition hover:bg-[#E5BB4D]"
            >
              Request a Demo
            </a>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-3 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Nagari. All rights reserved.
            </p>

            <p>Building Better Schools</p>
          </div>
        </div>
      </div>
    </footer>
  );
}