"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-amber-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">✝️</span>
            <span className="font-bold text-lg text-amber-900 tracking-tight">
              Doa Katolik
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors"
            >
              Beranda
            </Link>
            <Link
              href="/kategori"
              className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors"
            >
              Kategori
            </Link>
            <Link
              href="/doa"
              className="text-sm font-medium text-gray-600 hover:text-amber-700 transition-colors"
            >
              Semua Doa
            </Link>
            <Link
              href="/cari"
              className="flex items-center gap-1 text-sm font-medium text-white bg-amber-700 hover:bg-amber-800 px-4 py-2 rounded-full transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              Cari
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-amber-50"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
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

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-amber-100 mt-2 pt-4 space-y-2">
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-amber-50 transition"
            >
              Beranda
            </Link>
            <Link
              href="/kategori"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-amber-50 transition"
            >
              Kategori
            </Link>
            <Link
              href="/doa"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-amber-50 transition"
            >
              Semua Doa
            </Link>
            <Link
              href="/cari"
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-amber-50 transition"
            >
              🔍 Cari Doa
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
