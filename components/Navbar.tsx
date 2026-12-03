"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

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
    <header className="fixed inset-x-0 top-0 z-50 animate-[fadeDown_0.6s_ease-out]">
      <nav className="border-b border-white/10 bg-[#071F1A]/95 shadow-lg backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[76px] lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 sm:gap-3"
            aria-label="Nagari home"
          >
            <Image
              src="/nagari-logo.png"
              alt="Nagari logo"
              width={72}
              height={72}
              className="h-14 w-14 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16 lg:h-[72px] lg:w-[72px]"
            />

            <div className="leading-tight">
              <div className="text-xl font-bold tracking-wide text-white transition-colors duration-300 group-hover:text-[#E5BB4D] sm:text-2xl">
                Nagari
              </div>

              <div className="mt-0.5 hidden text-[9px] font-medium uppercase tracking-[0.16em] text-gray-400 sm:block sm:text-[10px] sm:tracking-[0.18em]">
                Building Better Schools
              </div>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-5 md:flex lg:gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="group relative rounded-md px-2 py-2 text-sm font-medium text-gray-300 transition-all duration-300 hover:-translate-y-0.5 hover:text-white"
              >
                {link.name}

                <span className="absolute bottom-0 left-2 right-2 h-px origin-left scale-x-0 bg-[#D4A72C] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}

            <a
              href="https://nagari-portal.vercel.app/login"
              className="rounded-md px-2 py-2 text-sm font-semibold text-white underline decoration-[#D4A72C] underline-offset-8 transition-colors hover:text-[#E5BB4D]"
            >
              Portal sign in
            </a>

            <a
              href="/contact"
              className="ml-1 rounded-lg bg-[#D4A72C] px-4 py-2.5 text-sm font-semibold text-[#071F1A] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E5BB4D] hover:shadow-md active:translate-y-0 lg:px-5"
            >
              Request a Demo
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            className="rounded-lg border border-white/10 p-2 text-white transition-all duration-300 hover:border-white/20 hover:bg-white/10 active:scale-95 md:hidden"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className={`h-6 w-6 transition-transform duration-300 ${
                isMenuOpen ? "rotate-90" : "rotate-0"
              }`}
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

        {/* Mobile navigation */}
        <div
          className={`overflow-hidden border-t border-white/10 bg-[#071F1A] transition-all duration-300 ease-out md:hidden ${
            isMenuOpen
              ? "max-h-[420px] opacity-100"
              : "pointer-events-none max-h-0 opacity-0"
          }`}
        >
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-2 sm:px-6 sm:py-4">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`border-b border-white/5 py-3.5 text-sm font-medium text-gray-300 transition-all duration-300 hover:pl-2 hover:text-[#D4A72C] sm:py-4 ${
                  isMenuOpen
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-3 opacity-0"
                }`}
                style={{
                  transitionDelay: isMenuOpen ? `${index * 40}ms` : "0ms",
                }}
              >
                {link.name}
              </a>
            ))}

            <a
              href="https://nagari-portal.vercel.app/login"
              onClick={() => setIsMenuOpen(false)}
              className="border-b border-white/5 py-3.5 text-sm font-semibold text-white"
            >
              Portal sign in
            </a>

            <a
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className={`mt-4 rounded-lg bg-[#D4A72C] px-5 py-3 text-center text-sm font-semibold text-[#071F1A] shadow-sm transition-all duration-300 hover:bg-[#E5BB4D] active:scale-[0.98] ${
                isMenuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-2 opacity-0"
              }`}
              style={{
                transitionDelay: isMenuOpen
                  ? `${navLinks.length * 40}ms`
                  : "0ms",
              }}
            >
              Request a Demo
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
