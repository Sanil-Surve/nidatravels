import { Phone, Mail, MapPin, Clock } from "lucide-react";
import ContactForm from "./ContactForm";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-brand-navy via-[#0a3d8f] to-[#1d5fc4] px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center text-white">
          <p className="mb-2 text-sm font-extrabold tracking-widest text-brand-orange uppercase">
            Instant Booking
          </p>
          <h2 className="text-3xl font-extrabold md:text-4xl">Contact Us</h2>
          <p className="mt-2 text-white/80">
            Reach out on WhatsApp or visit our pickup location in Khed.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="glass-dark flex flex-col justify-between space-y-6 p-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-extrabold">Get in Touch</h3>
              <p className="flex items-center gap-3 text-white/90">
                <Phone size={20} className="shrink-0 text-brand-orange" />
                <a
                  href="tel:+919970272093"
                  className="transition hover:text-brand-orange"
                >
                  +91 99702 72093
                </a>
              </p>
              <p className="flex items-center gap-3 text-white/90">
                <Mail size={20} className="shrink-0 text-brand-orange" />
                <span>hello@nidatravels.com</span>
              </p>
              <p className="flex items-start gap-3 text-white/90">
                <MapPin size={20} className="mt-0.5 shrink-0 text-brand-orange" />
                <span>
                  Jalal Shah Mohalla, Hanuman Tekari, Bhoste, Khed, Maharashtra
                  415709
                </span>
              </p>
              <p className="flex items-center gap-3 text-white/90">
                <Clock size={20} className="shrink-0 text-brand-orange" />
                <span>Open daily, 8 AM to 10 PM</span>
              </p>
            </div>

            <iframe
              title="Location map - Nida Travels, Khed"
              src="https://www.google.com/maps?q=Jalal+Shah+Mohalla,+Hanuman+Tekari,+Bhoste,+Khed,+Maharashtra+415709&output=embed"
              className="h-56 w-full rounded-xl border border-white/20"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
