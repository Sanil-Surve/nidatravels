import Image from "next/image";
import { Users, Fuel, Settings2 } from "lucide-react";
import type { Car } from "@/data/cars";
import { waLink } from "@/lib/whatsapp";

export default function CarCard({ car }: { car: Car }) {
  const message = `Hi, I want to book the ${car.name} (₹${car.pricePerDay}/day). Please share availability.`;

  return (
    <article className="glass flex flex-col justify-between p-5 transition duration-300 hover:-translate-y-1.5">
      <div>
        <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-2xl bg-white/80">
          {car.badge && (
            <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-brand-navy px-3 py-1 text-xs font-bold text-white">
              {car.badge}
            </span>
          )}
          <Image
            src={car.image}
            alt={car.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-2 drop-shadow-md"
          />
        </div>

        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-xl font-extrabold text-brand-navy">{car.name}</h3>
          <span className="rounded-full bg-brand-navy/10 px-2.5 py-0.5 text-xs font-bold text-brand-navy">
            {car.type}
          </span>
        </div>

        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-black/70">
          <li className="flex items-center gap-1.5">
            <Users size={16} className="text-brand-navy" /> {car.seats} Seats
          </li>
          <li className="flex items-center gap-1.5">
            <Settings2 size={16} className="text-brand-navy" />{" "}
            {car.transmission}
          </li>
          <li className="flex items-center gap-1.5">
            <Fuel size={16} className="text-brand-navy" /> {car.fuel}
          </li>
        </ul>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-brand-navy/10 pt-4">
        <p className="text-2xl font-extrabold text-brand-black">
          ₹{car.pricePerDay.toLocaleString("en-IN")}
          <span className="text-sm font-semibold text-black/60"> / day</span>
        </p>
        <a
          href={waLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-book !px-5 !py-2.5 text-sm"
        >
          Book Now
        </a>
      </div>
    </article>
  );
}
