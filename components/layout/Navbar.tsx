"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Search, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 z-50 w-full border-b border-transparent bg-[#071722]/70 supports-[backdrop-filter]:bg-[#06393C]/30 backdrop-blur-2xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-10 py-4">

          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <Image
              src="/logo.png"
              alt="SUST MedBase Logo"
              width={60}
              height={60}
              className="drop-shadow-[0_0_20px_rgba(55,232,213,0.35)] transition-transform duration-300 hover:scale-105"
            />
            <div>
              <p className="text-xl font-bold tracking-tight text-white">
                SUST MedBase
              </p>
              <p className="text-xs text-white/">
                Faculty of Medicine • SUST
              </p>
            </div>
          </Link>

          {/* Center Navigation */}
          <div className="hidden flex-1 items-center justify-center gap-10 md:flex">

            <Link
              href="/"
              className="text-sm font-medium text-white/70 transition-colors duration-300 hover:text-white"
            >
              Home
            </Link>

            <div className="group flex w-72 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white/70 shadow-inner backdrop-blur-xl transition-all duration-300 focus-within:border-[#37E8D5]/50 focus-within:shadow-[0_0_0_4px_rgba(55,232,213,0.12)] hover:border-white/25">
              <Search className="h-4 w-4 shrink-0 text-white/50 transition-colors duration-300 group-focus-within:text-[#37E8D5]" />
              <input
                type="text"
                placeholder="Search books, lectures, notes..."
                className="w-full bg-transparent text-white placeholder:text-white/40 outline-none"
              />
            </div>

            <Link
              href="/contact"
              className="text-sm font-medium text-white/70 transition-colors duration-300 hover:text-white"
            >
              Contact Us
            </Link>

          </div>

          {/* Right Button */}
          <div className="hidden md:flex">
            <Link
              href="/signup"
              className="rounded-full bg-gradient-to-r from-[#00BFA6] to-[#37E8D5] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(0,191,166,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(55,232,213,0.45)] active:translate-y-0"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="text-white transition-colors duration-300 hover:text-[#37E8D5] md:hidden"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="flex flex-col gap-4 border-b border-white/10 bg-[#071722]/90 px-6 py-5 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-2xl md:hidden">

            <Link
              href="/"
              className="font-medium text-white/80 transition-colors duration-300 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>

            <Link
              href="/contact"
              className="font-medium text-white/80 transition-colors duration-300 hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </Link>

            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white/70 backdrop-blur-xl transition-all duration-300 focus-within:border-[#37E8D5]/50">
              <Search className="h-4 w-4 shrink-0 text-white/50" />
              <input
                type="text"
                placeholder="Search books, lectures, notes..."
                className="w-full bg-transparent text-white placeholder:text-white/40 outline-none"
              />
            </div>

            <hr className="border-white/10" />

            <Link
              href="/signup"
              className="w-full rounded-full bg-gradient-to-r from-[#00BFA6] to-[#37E8D5] py-2.5 text-center text-sm font-semibold text-white shadow-[0_4px_20px_rgba(0,191,166,0.35)] transition-all duration-300 hover:-translate-y-0.5"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </div>
        )}
      </nav>

      {/* Spacer */}
      <div className="h-28" aria-hidden="true" />
    </>
  );
}