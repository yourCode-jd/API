"use client";

import Link from "next/link";
import { useState } from "react";
import data from "../../data/landing.json";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  return (
    <header className="w-full relative top-0 left-0 bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-6">
        {/* Logo */}
        <Link href="/" className="text-3xl font-bold text-indigo-600">
          {data.header.logo}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:block">
          <ul className="flex gap-14">
            {data.header.navLinks.map((link, index) => (
              <li key={index}>
                <a href={link.href} className="text-black hover:text-indigo-600 text-sm uppercase">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="md:hidden flex flex-col bg-white shadow px-6 py-4">
          <Link
            href="#features"
            className="py-2 border-b"
            onClick={() => setMenuOpen(false)}
          >
            Features
          </Link>
          <Link
            href="#about"
            className="py-2 border-b"
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="#contact"
            className="py-2"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}
