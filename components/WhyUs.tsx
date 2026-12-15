import { BadgeIndianRupee, Truck, ShieldCheck, Headphones } from "lucide-react";

const benefits = [
  {
    icon: BadgeIndianRupee,
    title: "Transparent Pricing",
    description:
      "Flat daily rates with zero surprise fees. What you see on the card is exactly what you pay.",
  },
  {
    icon: Truck,
    title: "Free Delivery & Pickup",
    description:
      "Convenient doorstep delivery and pickup across Khed, Bhoste, and nearby railway stations.",
  },
  {
    icon: ShieldCheck,
    title: "Well-Maintained Cars",
    description:
      "Sanitized, regularly serviced vehicles with comprehensive insurance and verified documents.",
  },
  {
    icon: Headphones,
    title: "24×7 Roadside Support",
    description:
      "Round-the-clock assistance on call or WhatsApp so every highway or city trip stays worry-free.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="bg-gradient-to-br from-brand-navy via-[#0a3d8f] to-[#1653b8] px-6 py-20 text-white"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-extrabold tracking-widest text-brand-orange uppercase">
            The Promise
          </p>
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Why Choose Us
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-white/80">
            Built for effortless self-drive journeys—whether it is a weekday
            commute or a weekend coastal escape.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="glass-dark flex flex-col gap-3 p-6 transition hover:-translate-y-1"
            >
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-orange text-white shadow-[0_6px_18px_rgba(237,85,5,0.4)]">
                <Icon size={24} />
              </div>
              <h3 className="mt-1 text-lg font-extrabold">{title}</h3>
              <p className="text-sm leading-relaxed text-white/80">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
