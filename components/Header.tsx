"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-soft border-b border-blush-soft/80 relative">
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blush via-lavender to-rosegold bg-[length:200%_100%] animate-gradient-shift" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 relative">
        <Link
          href="/"
          className="font-serif text-xl font-semibold bg-gradient-to-r from-navy via-rosegold to-navy bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift tracking-wide"
        >
          Saint Beauty Clinic
        </Link>

        <button
          type="button"
          className="md:hidden flex flex-col gap-1.5 p-2.5 rounded-aesthetic hover:bg-blush-soft/60 aria-expanded:bg-blush-soft/60 transition-all duration-300"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span
            className={`block w-5 h-0.5 bg-rosegold rounded-full transition-all duration-300 ${
              open ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-rosegold rounded-full transition-all duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-rosegold rounded-full transition-all duration-300 ${
              open ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>

        <nav
          className={`absolute md:relative top-16 left-0 right-0 md:top-0 bg-white md:bg-transparent border-b md:border-0 border-blush-soft/60 md:flex md:gap-10 transition-all duration-300 overflow-hidden ${
            open ? "max-h-52 opacity-100" : "max-h-0 md:max-h-none opacity-0 md:opacity-100"
          }`}
        >
          <div className="px-4 py-5 md:py-0 md:flex md:items-center md:gap-10">
            <Link
              href="#about"
              className="block py-3 md:py-0 text-charcoal/75 font-medium hover:text-rosegold md:border-0 border-b border-blush-soft/50 transition-colors duration-300 relative md:after:absolute md:after:bottom-0 md:after:left-0 md:after:h-0.5 md:after:bg-gradient-to-r md:after:from-blush md:after:to-rosegold md:after:w-0 md:after:transition-all md:after:duration-300 md:hover:after:w-full"
              onClick={() => setOpen(false)}
            >
              About
            </Link>
            <Link
              href="#services"
              className="block py-3 md:py-0 text-charcoal/75 font-medium hover:text-rosegold md:border-0 border-b border-blush-soft/50 transition-colors duration-300 relative md:after:absolute md:after:bottom-0 md:after:left-0 md:after:h-0.5 md:after:bg-gradient-to-r md:after:from-blush md:after:to-rosegold md:after:w-0 md:after:transition-all md:after:duration-300 md:hover:after:w-full"
              onClick={() => setOpen(false)}
            >
              Services
            </Link>
            <Link
              href="#contact"
              className="block py-3 md:py-0 text-charcoal/75 font-medium hover:text-rosegold transition-colors duration-300 relative md:after:absolute md:after:bottom-0 md:after:left-0 md:after:h-0.5 md:after:bg-gradient-to-r md:after:from-blush md:after:to-rosegold md:after:w-0 md:after:transition-all md:after:duration-300 md:hover:after:w-full"
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
