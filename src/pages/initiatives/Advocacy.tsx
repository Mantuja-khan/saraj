import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import eventOutreach from "@/assets/foundation/foundation_4.jpeg";
import { Heart, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";

export default function Advocacy() {
  useEffect(() => {
    document.title = "Advocacy & Awareness — Saraj Foundation";
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* Banner */}
        <section className="relative overflow-hidden bg-brand-dark py-20 text-white lg:py-28">
          <div className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary">
              <Sparkles className="size-3.5" />
              Community Action
            </div>
            <h1 className="mt-6 font-cursive text-5xl font-bold tracking-wide sm:text-6xl lg:text-7xl">
              Advocacy &amp; Raising Awareness
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/85 max-w-2xl mx-auto font-sans">
              Giving voice to the vulnerable by protecting children's rights, combating malnutrition, and encouraging civic participation.
            </p>
          </div>
        </section>

        {/* Detailed Content */}
        <section className="py-16 sm:py-20 lg:py-24 bg-[#faf7f2]">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="relative overflow-hidden rounded-none shadow-xl">
                <img
                  src={eventOutreach}
                  alt="Advocacy and Awareness Program"
                  className="h-full w-full object-cover rounded-none"
                />
              </div>

              <div>
                <h2 className="font-cursive text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 leading-tight">
                  Driving Change from Within Grassroots Communities
                </h2>
                <p className="mt-4 text-stone-700 leading-relaxed text-base sm:text-lg font-sans">
                  Sustainable social progress requires shifts in community mindset. We collaborate with village councils, schools, and health workers to eliminate stigma around special needs, advocate for female education, and ensure child protection policies are actively enforced.
                </p>

                <div className="mt-8 space-y-3.5">
                  {[
                    "Village rallies and street theatre on right to education",
                    "Disability inclusion workshops to end social discrimination",
                    "Adolescent health and hygiene awareness sessions",
                    "Collaboration with legal aid and local authorities for child welfare",
                  ].map((pt, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="size-5 text-amber-500 shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base font-semibold text-stone-800">{pt}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Link to="/contact" className="btn-primary">
                    Join Our Awareness Campaign
                    <Heart className="size-4" />
                  </Link>
                  <Link
                    to="/initiatives"
                    className="inline-flex items-center justify-center rounded-full border border-stone-300 px-6 py-3 text-xs font-bold tracking-wider uppercase text-stone-700 hover:bg-stone-50 transition-colors"
                  >
                    All Initiatives
                    <ArrowRight className="size-4 ml-1.5" />
                  </Link>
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
