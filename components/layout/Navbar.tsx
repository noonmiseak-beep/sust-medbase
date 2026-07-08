"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/logo.png"
              alt="SUST MedBase Logo"
              width={50}
              height={50}
            />
            <div>
              <p className="text-xl font-bold text-brand-dark">
                SUST MedBase
              </p>
              <p className="text-xs text-brand-gray">
                Official Platform of SUMSA
              </p>
            </div>
          </Link>

          {/* Center Navigation */}
          <div className="hidden flex-1 items-center justify-center gap-8 md:flex">
            
            <Link
              href="/"
              className="text-sm font-medium text-brand-gray transition-colors hover:text-brand-dark"
            >
              Home
            </Link>

            <div className="flex items-center rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-brand-gray shadow-sm">
              🔍
              <input
                type="text"
                placeholder="Search resources..."
                className="ml-2 w-48 bg-transparent outline-none"
              />
            </div>

            <Link
              href="/contact"
              className="text-sm font-medium text-brand-gray transition-colors hover:text-brand-dark"
            >
              Contact Us
            </Link>

          </div>

          {/* Right Button */}
          <div className="hidden md:flex">
            <Link
              href="/signup"
              className="rounded-full bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Create Account →
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="text-brand-dark md:hidden"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="flex flex-col gap-4 border-b border-gray-100 bg-white px-6 py-4 shadow-sm md:hidden">

            <Link
              href="/"
              className="font-medium text-brand-gray"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>

            <Link
              href="/contact"
              className="font-medium text-brand-gray"
              onClick={() => setIsOpen(false)}
            >
              Contact Us
            </Link>

            <div className="flex items-center rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-brand-gray">
              🔍
              <input
                type="text"
                placeholder="Search..."
                className="ml-2 w-full bg-transparent outline-none"
              />
            </div>

            <hr className="border-gray-100" />

            <Link
              href="/signup"
              className="w-full rounded-full bg-brand-teal py-2.5 text-center text-sm font-semibold text-white"
              onClick={() => setIsOpen(false)}
            >
              Sign Up →
            </Link>
          </div>
        )}
      </nav>

      {/* Spacer */}
      <div className="h-20" aria-hidden="true" />
    </>
  );
}