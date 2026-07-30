"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "./button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav
        className="
          fixed
          inset-x-0
          top-0
          z-50
          w-full
          border-b
          border-transparent
          bg-[#071722]/70
          supports-[backdrop-filter]:bg-[#06393C]/30
          backdrop-blur-2xl
        "
      >

        <div
          className="
            mx-auto
            flex
            h-20
            max-w-7xl
            items-center
            justify-between
            px-6
            md:px-10
          "
        >

          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3"
          >
            <Image
              src="/logo.png"
              alt="SUST MedBase Logo"
              width={60}
              height={60}
              className="
                drop-shadow-[0_0_20px_rgba(55,232,213,0.35)]
                transition-transform
                duration-300
                hover:scale-105
              "
            />

            <div>
              <p className="text-xl font-bold tracking-tight text-white">
                SUST MedBase
              </p>

              <p className="text-xs text-white/60">
                Faculty of Medicine • SUST
              </p>
            </div>
          </Link>


          {/* Desktop Login */}
          <div className="hidden md:flex">
            <Button />
          </div>


          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="
              text-white
              transition-colors
              duration-300
              hover:text-[#37E8D5]
              md:hidden
            "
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
          <div
            className="
              flex
              flex-col
              gap-4
              border-b
              border-white/10
              bg-[#071722]/80
              px-6
              py-5
              shadow-[0_8px_32px_rgba(0,0,0,0.35)]
              backdrop-blur-2xl
              md:hidden
            "
          >

            <Button />

            <hr className="border-white/10" />

          </div>
        )}

      </nav>


      {/* Spacer */}
      <div
        className="h-20"
        aria-hidden="true"
      />

    </>
  );
}