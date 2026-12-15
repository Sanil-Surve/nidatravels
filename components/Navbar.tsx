"use client";

import { useEffect, useRef, useState } from "react";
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
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-3 top-3 z-40 mx-auto max-w-6xl sm:inset-x-4 sm:top-4"
    >
      <div className="glass flex items-center justify-between gap-2 px-3.5 py-2.5 sm:px-5 sm:py-3 md:px-6">
        <Link
          href="#home"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2 text-base font-extrabold whitespace-nowrap text-brand-navy sm:text-xl"
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-navy text-white sm:h-9 sm:w-9">
            <CarFront size={18} />
          </span>
          <span>{BUSINESS_NAME}</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 text-sm font-bold text-brand-black md:flex lg:gap-7 lg:text-base"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap transition hover:text-brand-orange"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn-book !px-3.5 !py-2 text-xs whitespace-nowrap sm:!px-5 sm:text-sm lg:text-base"
          >
            Book Now
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-brand-navy/20 bg-white/85 text-brand-navy transition hover:bg-white sm:h-10 sm:w-10 md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="glass mt-2 flex flex-col gap-1 !bg-white/95 p-3 font-bold text-brand-navy shadow-xl md:hidden"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-base transition hover:bg-brand-navy/5 hover:text-brand-orange"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-1 border-t border-brand-navy/10 pt-2">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-book w-full text-sm"
            >
              Book Now
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
