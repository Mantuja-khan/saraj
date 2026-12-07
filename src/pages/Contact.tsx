import { useEffect } from "react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Mail, MapPin, Phone, Clock, ExternalLink } from "lucide-react";

const SARAJ_ADDRESS =
  "TC - 524B/524C, CAPITALHIGH STREET, OPP. GANPATI PLAZA, BHIWADI, ALWAR (RAJ.) 301019";
const GOOGLE_MAPS_QUERY = encodeURIComponent(
  "Capital High Street, Opp. Ganpati Plaza, Bhiwadi, Alwar, Rajasthan 301019",
);
const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${GOOGLE_MAPS_QUERY}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
const GOOGLE_MAPS_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${GOOGLE_MAPS_QUERY}`;

export default function Contact() {
  useEffect(() => {
    document.title = "Contact Us — Saraj Foundation";
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* Contact Hero Banner */}
        <section className="relative overflow-hidden bg-brand-dark py-20 text-white lg:py-28">
          <div className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 size-96 rounded-full bg-amber-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary">
              <Mail className="size-3.5" />
              Get in Touch
            </div>

            <h1 className="mt-6 font-cursive text-5xl font-bold tracking-wide sm:text-6xl lg:text-7xl">
              Contact Saraj Foundation
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-white/80 max-w-2xl mx-auto font-sans">
              Have questions about donating, volunteering, or partnering with us? Visit our office
              or reach out directly via phone or email.
            </p>
          </div>
        </section>

        {/* Contact Info Cards + Live Location Map */}
        <section className="bg-[#fbfbf9] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 items-stretch">
              {/* Left Column: Contact Details */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-stone-900">
                    Reach Out Directly
                  </h2>
                  <p className="mt-2 text-stone-600 text-base leading-relaxed">
                    Feel free to visit our office, give us a call, or email our support staff anytime.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-amber-500/15 text-amber-600">
                      <MapPin className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-stone-900 text-sm uppercase">LOCATION</h3>
                      <p className="text-stone-700 text-xs sm:text-sm mt-1 leading-relaxed">
                        <a
                          href={GOOGLE_MAPS_LINK_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-amber-600 transition-colors"
                        >
                          {SARAJ_ADDRESS}
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-teal-500/15 text-teal-600">
                      <Phone className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-stone-900 text-sm uppercase">PHONE</h3>
                      <p className="text-stone-700 text-xs sm:text-sm mt-1">
                        <a href="tel:9929984009" className="hover:text-primary transition-colors font-semibold">
                          9929984009
                        </a>
                      </p>
                      <p className="text-stone-400 text-xs mt-0.5">Mon–Sat from 9am to 6pm</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-orange-500/15 text-orange-600">
                      <Mail className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-stone-900 text-sm uppercase">EMAIL</h3>
                      <p className="text-stone-700 text-xs sm:text-sm mt-1">
                        <a
                          href="mailto:sarajfoundation001@gmail.com"
                          className="hover:text-primary transition-colors font-semibold"
                        >
                          sarajfoundation001@gmail.com
                        </a>
                      </p>
                      <p className="text-stone-400 text-xs mt-0.5">Online support 24/7</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-stone-100 text-stone-700">
                      <Clock className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-bold text-stone-900 text-sm uppercase">OPERATING HOURS</h3>
                      <p className="text-stone-700 text-xs sm:text-sm mt-1">
                        Monday – Saturday: 9:00 AM – 6:00 PM IST
                      </p>
                      <p className="text-stone-400 text-xs mt-0.5">Closed on National Holidays</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Saraj Foundation Live Map Address */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 bg-white px-6 py-5">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-stone-900">
                        Saraj Foundation Live Map
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm text-stone-600">
                        {SARAJ_ADDRESS}
                      </p>
                    </div>

                    <a
                      href={GOOGLE_MAPS_LINK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary !px-5 !py-2.5 text-xs font-bold shrink-0"
                    >
                      Open in Maps
                      <ExternalLink className="size-3.5" />
                    </a>
                  </div>

                  <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] w-full bg-stone-100">
                    <iframe
                      title="Saraj Foundation Live Location Map"
                      src={GOOGLE_MAPS_EMBED_URL}
                      className="h-full w-full min-h-[380px] sm:min-h-[460px] border-0"
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
