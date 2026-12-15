import { CarFront, MessageCircle, KeyRound } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: CarFront,
    title: "Choose Your Car",
    description:
      "Browse our fleet by category, seating, and fuel type to pick the car that fits your trip.",
  },
  {
    step: "02",
    icon: MessageCircle,
    title: "Confirm on WhatsApp",
    description:
      "Send your pickup and return dates with one tap. Get instant availability and transparent pricing.",
  },
  {
    step: "03",
    icon: KeyRound,
    title: "Drive Away",
    description:
      "Complete quick KYC verification, receive your sanitized car at your doorstep, and hit the road.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="bg-gradient-to-br from-[#eef3fb] via-white to-[#e6eefb] px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-extrabold tracking-widest text-brand-orange uppercase">
            3 Simple Steps
          </p>
          <h2 className="text-3xl font-extrabold text-brand-navy md:text-4xl">
            How It Works
          </h2>
          <p className="mt-2 text-black/70">
            From browsing to driving in minutes—no lengthy paperwork.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map(({ step, icon: Icon, title, description }) => (
            <div key={step} className="glass relative p-7">
              <span className="absolute top-5 right-6 text-4xl font-extrabold text-brand-navy/10">
                {step}
              </span>
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand-navy text-white">
                <Icon size={24} />
              </div>
              <h3 className="text-xl font-extrabold text-brand-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-black/70">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
