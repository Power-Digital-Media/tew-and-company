"use client";

import { useState } from "react";
import {
  Lock,
  CalendarCheck,
  Menu,
  X,
  Hexagon,
} from "lucide-react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Tax Services", href: "#services" },
  { label: "Business Advisory", href: "#why-us" },
  { label: "Tax Resources", href: "#resources" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="glass fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <Hexagon
            className="text-gold"
            size={28}
            strokeWidth={1.8}
          />
          <div className="flex flex-col leading-tight">
            <span className="text-navy font-bold text-base lg:text-lg tracking-tight">
              Tew &amp; Company, P.A.
            </span>
            <span className="hidden sm:block text-slate-light font-normal text-[11px] lg:text-xs tracking-wide">
              Certified Public Accountants
            </span>
          </div>
        </a>

        {/* Desktop Center Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-text hover:text-navy transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href="#portal"
            className="flex items-center gap-1.5 text-sm font-medium text-slate-text hover:text-navy transition-colors"
          >
            <Lock size={14} />
            Secure Client Portal
          </a>
          <a
            href="#book"
            className="btn-primary inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-white shadow-sm"
          >
            <CalendarCheck size={16} />
            Book Consultation
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-navy p-1"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden glass border-t border-border px-6 pb-6 pt-2">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-slate-text hover:text-navy py-2 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <hr className="border-border my-1" />
            <a
              href="#portal"
              className="flex items-center gap-1.5 text-sm font-medium text-slate-text hover:text-navy py-2"
            >
              <Lock size={14} />
              Secure Client Portal
            </a>
            <a
              href="#book"
              className="btn-primary inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-5 py-2.5 text-sm font-semibold text-white shadow-sm mt-1"
            >
              <CalendarCheck size={16} />
              Book Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
