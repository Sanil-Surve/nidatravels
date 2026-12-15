<!-- BEGIN:nextjs-agent-rules -->

Strinctly use BUN as package Manager instead of NPM. (Please check file `package.manager` which i have created, if not exists just create it with value `bun`)

# Car Rental Landing Page: Next.js Build Structure

Next.js (App Router) + TypeScript + Tailwind CSS. A single-page landing site with a glassmorphism look, a car fleet with prices, a contact section, and WhatsApp booking.

---

## 1. Tech Stack

| Layer     | Choice                                           |
| --------- | ------------------------------------------------ |
| Framework | Next.js 14/15, App Router                        |
| Language  | TypeScript                                       |
| Styling   | Tailwind CSS (with a few custom glass utilities) |
| Font      | Nunito via `next/font/google`                    |
| Images    | `next/image`                                     |
| Icons     | `lucide-react`                                   |
| Messaging | WhatsApp click-to-chat (`wa.me`)                 |
| Hosting   | Vercel                                           |

### Setup

```bash
npx create-next-app@latest car-rental --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd car-rental
npm install lucide-react
npm run dev
```

---

## 2. Project Structure

```
car-rental/
├── .env.local
├── public/
│   └── cars/
│       ├── swift.png
│       ├── creta.png
│       ├── innova.png
│       └── hero-bg.jpg
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Nunito font, metadata, floating WhatsApp button
│   │   ├── page.tsx            # Assembles all sections
│   │   └── globals.css         # Tailwind + glass utilities
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── CarGrid.tsx         # Filter chips + grid
│   │   ├── CarCard.tsx
│   │   ├── WhyUs.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Testimonials.tsx
│   │   ├── ContactSection.tsx
│   │   ├── ContactForm.tsx     # "use client"
│   │   ├── Footer.tsx
│   │   └── WhatsAppFloat.tsx
│   ├── data/
│   │   └── cars.ts             # Fleet data
│   └── lib/
│       └── whatsapp.ts         # Link builder
```

---

## 3. Environment Variables

`.env.local`

```bash
NEXT_PUBLIC_WA_NUMBER=91XXXXXXXXXX   # country code + number, no "+" or spaces
NEXT_PUBLIC_BUSINESS_NAME=DriveEase
```

---

## 4. Design System

### Colours (Tailwind v4 `@theme`, in `globals.css`)

```css
@import "tailwindcss";

@theme {
  --color-brand-white: #ffffff;
  --color-brand-black: #000000;
  --color-brand-navy: #00285f;
  --color-brand-orange: #ed5505;
  --font-sans: var(--font-nunito), ui-sans-serif, system-ui, sans-serif;
}
```

> Using Tailwind v3? Add the same colours under `theme.extend.colors` in `tailwind.config.ts` as `brand: { white, black, navy, orange }`.

### Glass utilities (`globals.css`)

```css
@layer components {
  .glass {
    @apply rounded-[20px] border border-white/60 bg-white/55 shadow-[0_8px_32px_rgba(0,40,95,0.15)];
    backdrop-filter: blur(16px) saturate(160%);
    -webkit-backdrop-filter: blur(16px) saturate(160%);
  }

  .glass-dark {
    @apply bg-brand-navy/45 rounded-[20px] border border-white/20 text-white;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }

  .btn-book {
    @apply bg-brand-orange inline-flex items-center justify-center rounded-full px-7 py-3 font-bold text-white shadow-[0_6px_18px_rgba(237,85,5,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(237,85,5,0.5)];
  }

  .btn-outline {
    @apply border-brand-navy text-brand-navy hover:bg-brand-navy inline-flex items-center justify-center rounded-full border-2 px-6 py-2.5 font-bold transition hover:text-white;
  }
}
```

> Glass needs something behind it to blur. Give section backgrounds a gradient such as `bg-gradient-to-br from-brand-navy via-[#0a3d8f] to-white`, or a blurred hero photo.

---

## 5. Core Files

### 5.1 `src/app/layout.tsx` (Nunito + floating button)

```tsx
import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DriveEase | Car Rental in Mumbai",
  description: "Self-drive cars with transparent daily pricing. Book instantly on WhatsApp.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="bg-brand-white font-sans text-brand-black antialiased">
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
```

### 5.2 `src/app/page.tsx`

```tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CarGrid from "@/components/CarGrid";
import WhyUs from "@/components/WhyUs";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CarGrid />
        <WhyUs />
        <HowItWorks />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
```

### 5.3 `src/data/cars.ts`

```ts
export type Car = {
  id: string;
  name: string;
  type: "Hatchback" | "Sedan" | "SUV" | "MPV";
  seats: number;
  transmission: "Manual" | "Automatic";
  fuel: "Petrol" | "Diesel" | "Electric" | "CNG";
  pricePerDay: number;
  image: string;
};

export const cars: Car[] = [
  { id: "swift",  name: "Maruti Swift",  type: "Hatchback", seats: 5, transmission: "Manual",    fuel: "Petrol",   pricePerDay: 1200, image: "/cars/swift.png" },
  { id: "city",   name: "Honda City",    type: "Sedan",     seats: 5, transmission: "Automatic", fuel: "Petrol",   pricePerDay: 2000, image: "/cars/city.png" },
  { id: "creta",  name: "Hyundai Creta", type: "SUV",       seats: 5, transmission: "Automatic", fuel: "Diesel",   pricePerDay: 2500, image: "/cars/creta.png" },
  { id: "thar",   name: "Mahindra Thar", type: "SUV",       seats: 4, transmission: "Manual",    fuel: "Diesel",   pricePerDay: 3000, image: "/cars/thar.png" },
  { id: "innova", name: "Toyota Innova", type: "MPV",       seats: 7, transmission: "Manual",    fuel: "Diesel",   pricePerDay: 3200, image: "/cars/innova.png" },
  { id: "nexon",  name: "Tata Nexon EV", type: "SUV",       seats: 5, transmission: "Automatic", fuel: "Electric", pricePerDay: 2800, image: "/cars/nexon.png" },
];
```

### 5.4 `src/lib/whatsapp.ts`

```ts
const NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? "";

export function waLink(message: string) {
  return `https://wa.me/${NUMBER}?text=${encodeURIComponent(message)}`;
}
```

### 5.5 `src/components/CarCard.tsx`

```tsx
import Image from "next/image";
import { Users, Fuel, Settings2 } from "lucide-react";
import type { Car } from "@/data/cars";
import { waLink } from "@/lib/whatsapp";

export default function CarCard({ car }: { car: Car }) {
  const message = `Hi, I want to book the ${car.name} (₹${car.pricePerDay}/day). Please share availability.`;

  return (
    <article className="glass p-5 transition hover:-translate-y-1.5">
      <div className="relative mb-4 aspect-[16/10]">
        <Image
          src={car.image}
          alt={car.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain drop-shadow-xl"
        />
      </div>

      <h3 className="text-xl font-bold text-brand-navy">{car.name}</h3>
      <p className="text-sm font-semibold text-black/60">{car.type}</p>

      <ul className="mt-3 flex flex-wrap gap-4 text-sm text-black/70">
        <li className="flex items-center gap-1.5"><Users size={16} /> {car.seats} Seats</li>
        <li className="flex items-center gap-1.5"><Settings2 size={16} /> {car.transmission}</li>
        <li className="flex items-center gap-1.5"><Fuel size={16} /> {car.fuel}</li>
      </ul>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-2xl font-extrabold text-brand-black">
          ₹{car.pricePerDay.toLocaleString("en-IN")}
          <span className="text-sm font-semibold text-black/60"> / day</span>
        </p>
        <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn-book">
          Book Now
        </a>
      </div>
    </article>
  );
}
```

### 5.6 `src/components/CarGrid.tsx` (client component for filters)

```tsx
"use client";

import { useState } from "react";
import { cars } from "@/data/cars";
import CarCard from "./CarCard";

const filters = ["All", "Hatchback", "Sedan", "SUV", "MPV"] as const;

export default function CarGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const list = active === "All" ? cars : cars.filter((c) => c.type === active);

  return (
    <section id="cars" className="bg-gradient-to-br from-white via-[#eef3fb] to-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-2 text-center text-3xl font-bold text-brand-navy md:text-4xl">Our Fleet</h2>
        <p className="mb-8 text-center text-black/70">Transparent daily pricing. No hidden charges.</p>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`rounded-full px-5 py-2 font-bold transition ${
                active === f
                  ? "bg-brand-navy text-white"
                  : "glass !rounded-full text-brand-navy hover:bg-white/80"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((car) => <CarCard key={car.id} car={car} />)}
        </div>
      </div>
    </section>
  );
}
```

### 5.7 `src/components/ContactForm.tsx` (sends to WhatsApp)

```tsx
"use client";

import { useState } from "react";
import { cars } from "@/data/cars";
import { waLink } from "@/lib/whatsapp";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", car: "", pickup: "", dropoff: "", message: "" });

  const update = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [k]: e.target.value });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello, I'd like to book a car.

Name: ${form.name}
Phone: ${form.phone}
Car: ${form.car}
Pickup: ${form.pickup}
Return: ${form.dropoff}
Message: ${form.message || "-"}`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  const input =
    "w-full rounded-xl border border-white/70 bg-white/70 px-4 py-3 font-semibold outline-none focus:border-brand-navy";

  return (
    <form onSubmit={onSubmit} className="glass grid gap-4 p-6 md:p-8">
      <input className={input} placeholder="Your Name" required value={form.name} onChange={update("name")} />
      <input className={input} type="tel" placeholder="Phone Number" required value={form.phone} onChange={update("phone")} />
      <select className={input} required value={form.car} onChange={update("car")}>
        <option value="">Select a car</option>
        {cars.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
      </select>
      <div className="grid gap-4 sm:grid-cols-2">
        <input className={input} type="date" required value={form.pickup} onChange={update("pickup")} />
        <input className={input} type="date" required value={form.dropoff} onChange={update("dropoff")} />
      </div>
      <textarea className={input} rows={4} placeholder="Any special request?" value={form.message} onChange={update("message")} />
      <button type="submit" className="btn-book w-full">Send on WhatsApp</button>
    </form>
  );
}
```

### 5.8 `src/components/ContactSection.tsx` (server component)

```tsx
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-gradient-to-br from-brand-navy via-[#0a3d8f] to-[#1d5fc4] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-center text-3xl font-bold text-white md:text-4xl">Contact Us</h2>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="glass-dark space-y-5 p-8">
            <p className="flex items-center gap-3"><Phone size={20} /> +91 XXXXX XXXXX</p>
            <p className="flex items-center gap-3"><Mail size={20} /> hello@yourdomain.com</p>
            <p className="flex items-center gap-3"><MapPin size={20} /> Your address, Mumbai</p>
            <p className="flex items-center gap-3"><Clock size={20} /> Open daily, 8 AM to 10 PM</p>
            <iframe
              title="Location map"
              src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
              className="h-56 w-full rounded-xl border-0"
              loading="lazy"
            />
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
```

### 5.9 `src/components/WhatsAppFloat.tsx`

```tsx
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink("Hi, I'd like to know more about your car rentals.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl animate-pulse"
    >
      <MessageCircle size={28} />
    </a>
  );
}
```

### 5.10 `src/components/Navbar.tsx` (sticky glass, outline)

```tsx
import Link from "next/link";

const links = [
  { href: "#home", label: "Home" },
  { href: "#cars", label: "Cars" },
  { href: "#why-us", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="glass fixed inset-x-4 top-4 z-40 flex items-center justify-between px-6 py-3">
      <Link href="#home" className="text-xl font-extrabold text-brand-navy">DriveEase</Link>
      <nav className="hidden gap-8 font-bold text-brand-black md:flex">
        {links.map((l) => <a key={l.href} href={l.href} className="hover:text-brand-orange">{l.label}</a>)}
      </nav>
      <a href="#contact" className="btn-book !px-5 !py-2">Book Now</a>
    </header>
  );
}
```

Add `html { scroll-behavior: smooth; }` in `globals.css` for smooth anchor scrolling. For a mobile menu, make a small `"use client"` toggle component.

---

## 6. Remaining Section Outlines

| Component                   | Content                                                                                                                                                                                               |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Hero.tsx`                  | Full-screen `next/image` background (`priority`), navy overlay, headline "Drive Your Way. Rent With Ease.", **Book Now** (orange) and **View Cars** (outline) buttons, plus a glass quick-search card |
| `WhyUs.tsx` (`id="why-us"`) | 4 glass tiles: transparent pricing, free delivery and pickup, well-maintained cars, 24×7 roadside support                                                                                             |
| `HowItWorks.tsx`            | 3 steps: Choose Car, Confirm on WhatsApp, Drive Away                                                                                                                                                  |
| `Testimonials.tsx`          | 3 glass cards with name, stars, review                                                                                                                                                                |
| `Footer.tsx`                | Logo, quick links, social icons, copyright                                                                                                                                                            |

---

## 7. Next.js-Specific Notes

- **Server vs client components:** everything is a server component by default. Only `CarGrid` (filter state) and `ContactForm` (form state, `window.open`) need `"use client"`.
- **Images:** always use `next/image` with `sizes`; give the hero `priority`. Use transparent PNG or WebP car images.
- **Font:** `next/font` self-hosts Nunito, so there is no layout shift and no external request.
- **Env vars:** only variables prefixed `NEXT_PUBLIC_` are available in client components. Restart `npm run dev` after editing `.env.local`.
- **SEO:** set `metadata` in `layout.tsx`. Add Open Graph tags and a `LocalBusiness` JSON-LD script for better local search.
- **Backdrop blur fallback:** wrap in `@supports not (backdrop-filter: blur(1px))` and use a solid `bg-white/90` for older browsers.

---

## 8. Build Order

1. Run `create-next-app`, install `lucide-react`, add `.env.local`
2. Set the colours, glass utilities and Nunito in `layout.tsx` and `globals.css`
3. Add `data/cars.ts`, `lib/whatsapp.ts`, `CarCard` and `CarGrid`
4. Build `Navbar` and `Hero`
5. Build `ContactSection` and `ContactForm`, then test the WhatsApp links
6. Add `WhatsAppFloat`, `WhyUs`, `HowItWorks`, `Testimonials` and `Footer`
7. Check responsiveness and run through the polish list below
8. Deploy to Vercel and add the env vars in the project settings

### Polish Checklist

- [ ] Replace `91XXXXXXXXXX` with the real WhatsApp number
- [ ] Add real car images to `public/cars/` (compressed, transparent background)
- [ ] Add the Google Maps embed URL
- [ ] Check contrast: white on `#00285F`, black on white
- [ ] Test the WhatsApp links on mobile and desktop
- [ ] Run Lighthouse and aim for 90+ on performance

<!-- END:nextjs-agent-rules -->
