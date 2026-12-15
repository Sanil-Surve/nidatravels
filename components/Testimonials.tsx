import { Star } from "lucide-react";

const reviews = [
  {
    name: "Aarav Sawant",
    trip: "Weekend trip to Dapoli • Hyundai Creta",
    quote:
      "Booked on WhatsApp in five minutes. The Creta was ready right on time near Khed, spotless inside and out, with zero hidden charges at return.",
  },
  {
    name: "Priya Shirke",
    trip: "Family travel in Konkan • Toyota Innova",
    quote:
      "Spacious, comfortable 7-seater for our family visit and railway station pickup. Transparent daily pricing and super responsive support.",
  },
  {
    name: "Rohan Kulkarni",
    trip: "Khed to Pune highway trip • Honda City",
    quote:
      "Smooth automatic drive and hassle-free handover in Bhoste. Definitely my go-to self-drive car rental whenever I travel from Khed.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-gradient-to-br from-white via-[#f1f5fc] to-[#e4ecf9] px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-extrabold tracking-widest text-brand-orange uppercase">
            Customer Stories
          </p>
          <h2 className="text-3xl font-extrabold text-brand-navy md:text-4xl">
            Loved by Drivers Across Khed &amp; Konkan
          </h2>
          <p className="mt-2 text-black/70">
            Real feedback from commuters, families, and weekend road-trippers.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <article key={r.name} className="glass flex flex-col justify-between p-6">
              <div>
                <div
                  className="mb-4 flex gap-1 text-brand-orange"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      fill="currentColor"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-black/80">
                  &ldquo;{r.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-brand-navy/10 pt-4">
                <p className="font-extrabold text-brand-navy">{r.name}</p>
                <p className="text-xs font-semibold text-black/60">{r.trip}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
