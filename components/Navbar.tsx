"use client";

import { useState } from "react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Features", href: "/features" },
  { name: "How It Works", href: "/how-it-works" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="border-b border-white/10 bg-[#071F1A]/95 shadow-lg backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 lg:px-8">
          <a
            href="/"
            className="flex items-center gap-3"
            aria-label="Nagari home"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4A72C] shadow-sm">
              <span className="text-xl font-bold text-[#071F1A]">N</span>
            </div>

            <div className="leading-none">
              <div className="text-xl font-bold tracking-wide text-white">
                Nagari
              </div>

              <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-gray-400">
                Building Better Schools
              </div>
            </div>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="rounded-md px-2 py-2 text-sm font-medium text-gray-300 transition hover:bg-white/5 hover:text-white"
              >
                {link.name}
              </a>
            ))}

            <a
              href="/contact"
              className="ml-1 rounded-lg bg-[#D4A72C] px-5 py-2.5 text-sm font-semibold text-[#071F1A] shadow-sm transition hover:-translate-y-0.5 hover:bg-[#E5BB4D] hover:shadow-md"
            >
              Request a Demo
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            className="rounded-lg border border-white/10 p-2 text-white transition hover:bg-white/10 md:hidden"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-6 w-6"
              aria-hidden="true"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              )}
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="border-t border-white/10 bg-[#071F1A] md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col px-6 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="border-b border-white/5 py-4 text-sm font-medium text-gray-300 transition hover:text-[#D4A72C]"
                >
                  {link.name}
                </a>
              ))}

              <a
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="mt-5 rounded-lg bg-[#D4A72C] px-5 py-3 text-center text-sm font-semibold text-[#071F1A]"
              >
                Request a Demo
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}