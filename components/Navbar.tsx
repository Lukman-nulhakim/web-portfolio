"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 px-6 py-0 transition-all duration-300 ${
        scrolled
          ? "bg-[rgba(5,11,23,0.92)] shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-[rgba(5,11,23,0.7)] backdrop-blur-xl border-b border-[rgba(148,163,184,0.06)]"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
        <Link href="#home" className="flex items-center gap-2 group">
          {/* <div className="w-8 h-8 rounded-lg bg-primary-600/20 border border-primary-500/30 flex items-center justify-center group-hover:bg-primary-600/30 transition-all">
            <span className="font-mono text-primary-400 text-sm font-bold">R</span>
          </div> */}
          <span className="font-syne font-bold text-white text-lg tracking-tight">
            <span className="text-primary-400">Lukman</span>Nulhakim
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#hero-about" className="nav-link">
            About
          </Link>
          <Link href="#skills" className="nav-link">
            Skills
          </Link>
          <Link href="#experience" className="nav-link">
            Experience
          </Link>
          <Link href="#projects" className="nav-link">
            Projects
          </Link>
          <Link href="#contact" className="nav-link">
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="/CV_LUKMAN_NULHAKIM.pdf"
            download
            className="hidden md:inline-flex items-center gap-2 btn-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg relative z-10"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CV
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-slate-400 hover:text-white transition-colors p-2"
          >
            {menuOpen ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden px-4 pb-6 transition-all duration-300 ${menuOpen ? "block" : "hidden"}`}
      >
        <div className="glass rounded-2xl p-6 mt-2 flex flex-col gap-4">
          <Link
            href="#hero-about"
            className="nav-link text-base py-1"
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="#skills"
            className="nav-link text-base py-1"
            onClick={() => setMenuOpen(false)}
          >
            Skills
          </Link>
          <Link
            href="#experience"
            className="nav-link text-base py-1"
            onClick={() => setMenuOpen(false)}
          >
            Experience
          </Link>
          <Link
            href="#projects"
            className="nav-link text-base py-1"
            onClick={() => setMenuOpen(false)}
          >
            Projects
          </Link>
          <Link
            href="#contact"
            className="nav-link text-base py-1"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
          <a
            href="/CV_LUKMAN_NULHAKIM.pdf"
            download
            className="btn-primary text-white text-sm font-semibold px-5 py-3 rounded-lg text-center relative z-10"
            onClick={() => setMenuOpen(false)}
          >
            Download CV
          </a>
        </div>
      </div>
    </nav>
  );
}
