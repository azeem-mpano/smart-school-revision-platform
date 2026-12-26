
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Subjects", href: "/subjects" },
    { name: "Practice", href: "/practice" },
    { name: "Quiz", href: "/quiz" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Login", href: "/login" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="text-xl font-bold text-blue-700">
          Smart<span className="text-slate-800">School</span>
        </Link>
        
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border px-3 py-2 text-slate-700 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-blue-700"
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      {menuOpen && (
        <div className="flex flex-col gap-4 border-t px-5 py-5 md:hidden">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-medium text-slate-700 hover:text-blue-700"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
