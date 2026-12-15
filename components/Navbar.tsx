"use client";

import { useState } from "react";
import Link from "next/link";
import { CarFront, Menu, X } from "lucide-react";
import { BUSINESS_NAME } from "@/lib/whatsapp";

const links = [
  { href: "#home", label: "Home" },
  { href: "#cars", label: "Cars" },
  { href: "#why-us", label: "Why Us" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-4 top-4 z-40 mx-auto max-w-6xl">
      <div className="glass flex items-center justify-between px-5 py-3 md:px-6">
        <Link
          href="#home"
          className="flex items-center gap-2 text-xl font-extrabold text-brand-navy"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-navy text-white">
            <CarFront size={18} />
          </span>
          <span>{BUSINESS_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-7 font-bold text-brand-black md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="transition hover:text-brand-orange"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="#contact" className="btn-book !px-5 !py-2 text-sm md:text-base">
            Book Now
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full border border-brand-navy/20 bg-white/80 text-brand-navy md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="glass mt-2 flex flex-col gap-2 p-4 font-bold text-brand-navy md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-2.5 transition hover:bg-white/80 hover:text-brand-orange"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
