import Link from "next/link";
import { CarFront, Mail, MessageCircle, Phone } from "lucide-react";
import { BUSINESS_NAME, waLink } from "@/lib/whatsapp";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#cars", label: "Our Fleet" },
  { href: "#why-us", label: "Why Us" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-navy px-6 py-12 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Link
            href="#home"
            className="inline-flex items-center gap-2 text-xl font-extrabold"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-orange text-white">
              <CarFront size={18} />
            </span>
            <span>{BUSINESS_NAME}</span>
          </Link>
          <p className="mt-2 max-w-xs text-sm text-white/75">
            Self-drive car rentals in Khed, Maharashtra with transparent daily
            pricing and instant WhatsApp booking.
          </p>
        </div>

        <nav className="flex flex-wrap gap-6 text-sm font-bold text-white/85">
          {quickLinks.map((l) => (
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
          <a
            href={waLink("Hi, I'd like to inquire about a car rental.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-brand-orange"
          >
            <MessageCircle size={18} />
          </a>
          <a
            href="tel:+919970272093"
            aria-label="Call +91 99702 72093"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-brand-orange"
          >
            <Phone size={18} />
          </a>
          <a
            href="#contact"
            aria-label="Email and contact"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-brand-orange"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-white/15 pt-6 text-center text-xs text-white/65">
        © {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
      </div>
    </footer>
  );
}
