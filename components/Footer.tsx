import Link from "next/link";
import Image from "next/image";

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
    <footer className="overflow-hidden bg-[#071F1A] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 animate-[fadeUp_0.7s_ease-out] md:grid-cols-[1.4fr_0.8fr_1fr] md:gap-12">
          {/* Brand */}
          <div className="max-w-md">
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 sm:gap-3"
            >
              <Image
                src="/nagari-logo.png"
                alt="Nagari logo"
                width={80}
                height={80}
                className="h-16 w-16 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20"
              />

              <div className="leading-tight">
                <div className="text-xl font-bold transition-colors duration-300 group-hover:text-[#D4A72C] sm:text-2xl">
                  Nagari
                </div>

                <div className="mt-1 text-[9px] uppercase tracking-[0.16em] text-gray-400 sm:text-[10px] sm:tracking-[0.18em]">
                  Building Better Schools
                </div>
              </div>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-6 text-gray-400 sm:mt-6 sm:text-base sm:leading-7">
              A school management platform designed to help schools organise
              their academic and administrative operations.
            </p>
          </div>

          {/* Explore */}
          <div className="animate-[fadeUp_0.6s_ease-out_0.1s_both]">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A72C] sm:text-sm sm:tracking-wider">
              Explore
            </h3>

            <div className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block w-fit text-sm text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="animate-[fadeUp_0.6s_ease-out_0.2s_both]">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A72C] sm:text-sm sm:tracking-wider">
              Contact
            </h3>

            <div className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
              {phoneNumbers.map((number) => (
                <a
                  key={number}
                  href={`tel:${number}`}
                  className="block w-fit text-sm text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-white"
                >
                  {number}
                </a>
              ))}

              <a
                href="mailto:nagarischoolsystem@gmail.com"
                className="block max-w-full break-all text-sm text-gray-400 transition-colors duration-300 hover:text-white"
              >
                nagarischoolsystem@gmail.com
              </a>
            </div>

            <a
              href="/contact"
              className="mt-5 inline-flex rounded-lg bg-[#D4A72C] px-5 py-2.5 text-sm font-semibold text-[#071F1A] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E5BB4D] hover:shadow-md active:translate-y-0 active:scale-[0.98] sm:mt-6"
            >
              Request a Demo
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 border-t border-white/10 pt-5 sm:mt-14 sm:pt-6">
          <div className="flex flex-col gap-2 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:text-sm">
            <p>© {new Date().getFullYear()} Nagari. All rights reserved.</p>

            <p>Building Better Schools</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
