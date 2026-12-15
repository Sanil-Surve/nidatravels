"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Calendar, CarFront, ShieldCheck } from "lucide-react";
import { cars } from "@/data/cars";
import { waLink } from "@/lib/whatsapp";

export default function Hero() {
  const [selectedCar, setSelectedCar] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi, I'd like to check availability for a self-drive car.

Car Preference: ${selectedCar || "Any available car"}
Pickup Date: ${pickupDate || "Flexible"}
Return Date: ${returnDate || "Flexible"}`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <Image
        src="/cars/hero-bg.jpg"
        alt="Self-drive car cruising along a scenic Maharashtra coastal highway at twilight"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/92 via-brand-navy/75 to-[#0a3d8f]/55" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="text-white">
          <span className="glass-dark mb-5 inline-flex items-center gap-2 !rounded-full px-4 py-1.5 text-sm font-bold text-white/95">
            <ShieldCheck size={16} className="text-brand-orange" />
            Self-Drive Rentals in Khed &amp; Konkan
          </span>

          <h1 className="text-4xl leading-tight font-extrabold tracking-tight md:text-6xl">
            Drive Your Way.{" "}
            <span className="text-brand-orange">Rent With Ease.</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            Clean, well-maintained hatchbacks, sedans, SUVs, and EVs with
            transparent daily pricing, free doorstep delivery, and instant
            booking on WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" className="btn-book">
              Book Now <ArrowRight size={18} />
            </a>
            <a
              href="#cars"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/75 bg-white/10 px-6 py-3 font-bold text-white backdrop-blur-md transition hover:bg-white hover:text-brand-navy"
            >
              View Cars
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/20 pt-6 text-xs sm:gap-4 sm:text-sm">
            <div>
              <p className="text-xl font-extrabold text-white sm:text-2xl">₹1,200</p>
              <p className="text-white/75">Starting / day</p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-white sm:text-2xl">Zero</p>
              <p className="text-white/75">Hidden charges</p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-white sm:text-2xl">24×7</p>
              <p className="text-white/75">Roadside assist</p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleQuickSearch}
          className="glass space-y-4 p-6 text-brand-black md:p-7"
        >
          <div className="flex items-center gap-2 text-brand-navy">
            <CarFront size={22} className="text-brand-orange" />
            <h2 className="text-xl font-extrabold">Quick Availability Check</h2>
          </div>
          <p className="text-sm text-black/70">
            Pick your car and dates for an instant quote on WhatsApp.
          </p>

          <div>
            <label
              htmlFor="hero-car"
              className="mb-1.5 block text-xs font-bold tracking-wide text-brand-navy uppercase"
            >
              Preferred Car
            </label>
            <select
              id="hero-car"
              value={selectedCar}
              onChange={(e) => setSelectedCar(e.target.value)}
              className="w-full rounded-xl border border-white/80 bg-white/85 px-4 py-3 font-semibold text-brand-black outline-none focus:border-brand-navy"
            >
              <option value="">Any Available Car</option>
              {cars.map((car) => (
                <option key={car.id} value={car.name}>
                  {car.name} — ₹{car.pricePerDay.toLocaleString("en-IN")}/day
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="hero-pickup"
                className="mb-1.5 flex items-center gap-1 text-xs font-bold tracking-wide text-brand-navy uppercase"
              >
                <Calendar size={13} /> Pickup Date
              </label>
              <input
                id="hero-pickup"
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full rounded-xl border border-white/80 bg-white/85 px-3.5 py-3 text-sm font-semibold text-brand-black outline-none focus:border-brand-navy"
              />
            </div>

            <div>
              <label
                htmlFor="hero-return"
                className="mb-1.5 flex items-center gap-1 text-xs font-bold tracking-wide text-brand-navy uppercase"
              >
                <Calendar size={13} /> Return Date
              </label>
              <input
                id="hero-return"
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full rounded-xl border border-white/80 bg-white/85 px-3.5 py-3 text-sm font-semibold text-brand-black outline-none focus:border-brand-navy"
              />
            </div>
          </div>

          <button type="submit" className="btn-book w-full">
            Check on WhatsApp <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </section>
  );
}
