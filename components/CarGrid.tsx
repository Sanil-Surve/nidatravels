"use client";

import { useState } from "react";
import { cars } from "@/data/cars";
import CarCard from "./CarCard";

const filters = ["All", "Hatchback", "Sedan", "SUV", "MPV"] as const;

export default function CarGrid() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const list = active === "All" ? cars : cars.filter((c) => c.type === active);

  return (
    <section
      id="cars"
      className="bg-gradient-to-br from-white via-[#e9f0fb] to-white px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-extrabold tracking-widest text-brand-orange uppercase">
            Self-Drive Fleet
          </p>
          <h2 className="text-3xl font-extrabold text-brand-navy md:text-4xl">
            Our Fleet
          </h2>
          <p className="mt-2 text-black/70">
            Transparent daily pricing. No hidden charges.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={`cursor-pointer rounded-full px-5 py-2 font-bold transition ${
                active === f
                  ? "bg-brand-navy text-white shadow-[0_6px_18px_rgba(0,40,95,0.25)]"
                  : "glass !rounded-full text-brand-navy hover:bg-white/90"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
}
