"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { cars } from "@/data/cars";
import { waLink } from "@/lib/whatsapp";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    car: "",
    pickup: "",
    dropoff: "",
    message: "",
  });

  const update =
    (k: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >
    ) =>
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
    "w-full rounded-xl border border-white/75 bg-white/80 px-4 py-3 font-semibold text-brand-black placeholder:text-black/45 outline-none transition focus:border-brand-navy focus:bg-white";

  return (
    <form onSubmit={onSubmit} className="glass grid gap-4 p-6 md:p-8">
      <div>
        <h3 className="text-2xl font-extrabold text-brand-navy">
          Book Your Ride
        </h3>
        <p className="mt-1 text-sm text-black/70">
          Fill in your trip details and send directly to our WhatsApp desk.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1 block text-xs font-bold text-brand-navy uppercase"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            className={input}
            placeholder="Your Name"
            required
            value={form.name}
            onChange={update("name")}
          />
        </div>
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1 block text-xs font-bold text-brand-navy uppercase"
          >
            Phone Number
          </label>
          <input
            id="contact-phone"
            className={input}
            type="tel"
            placeholder="Enter your mobile number"
            required
            value={form.phone}
            onChange={update("phone")}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-car"
          className="mb-1 block text-xs font-bold text-brand-navy uppercase"
        >
          Select Car
        </label>
        <select
          id="contact-car"
          className={input}
          required
          value={form.car}
          onChange={update("car")}
        >
          <option value="">Select a car</option>
          {cars.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name} (₹{c.pricePerDay.toLocaleString("en-IN")}/day)
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-pickup"
            className="mb-1 block text-xs font-bold text-brand-navy uppercase"
          >
            Pickup Date
          </label>
          <input
            id="contact-pickup"
            className={input}
            type="date"
            required
            value={form.pickup}
            onChange={update("pickup")}
          />
        </div>
        <div>
          <label
            htmlFor="contact-dropoff"
            className="mb-1 block text-xs font-bold text-brand-navy uppercase"
          >
            Return Date
          </label>
          <input
            id="contact-dropoff"
            className={input}
            type="date"
            required
            value={form.dropoff}
            onChange={update("dropoff")}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1 block text-xs font-bold text-brand-navy uppercase"
        >
          Special Request
        </label>
        <textarea
          id="contact-message"
          className={input}
          rows={3}
          placeholder="Pickup location, child seat, airport delivery..."
          value={form.message}
          onChange={update("message")}
        />
      </div>

      <button type="submit" className="btn-book w-full">
        Send on WhatsApp <Send size={18} />
      </button>
    </form>
  );
}
