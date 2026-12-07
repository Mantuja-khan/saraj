import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import sarajChildrenLogo from "@/assets/saraj-children-logo.png";
import heroBgSaraj from "@/assets/hero-bg-saraj.png";
import heroBgMobile from "@/assets/hero-bg-mobile.png";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-brand-dark text-white">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0 select-none">
        {/* Desktop Hero Background */}
        <img
          src={heroBgSaraj}
          alt="Saraj Foundation Hero Background"
          className="hidden lg:block h-full w-full object-cover object-center rounded-none"
        />

        {/* Small Screen / Mobile Hero Background */}
        <div className="block lg:hidden absolute inset-0">
          <img
            src={heroBgMobile}
            alt="Saraj Foundation Mobile Hero Background"
            className="h-full w-full object-cover object-center rounded-none"
          />
          {/* Gentle dark gradient overlay for optimal text legibility on small screens */}
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/85 via-stone-950/70 to-stone-950/85" />
        </div>

        {/* Desktop scrim only over the text area so the image area has NO dark shading on any screen */}
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/85 to-transparent lg:w-[58%] pointer-events-none" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl lg:min-h-[660px] lg:grid-cols-2">
        {/* Left Column: Heading & CTA */}
        <div className="relative z-10 flex flex-col justify-center px-6 py-16 sm:px-10 lg:py-28 xl:pl-14">
          <h1 className="mt-5 max-w-xl font-cursive text-5xl leading-[1.08] font-bold sm:text-6xl lg:text-7xl xl:text-[4.6rem] tracking-wide text-white drop-shadow-md">
            Help The Needy &amp; bring back their smiles
          </h1>
          <p className="mt-6 max-w-md text-base sm:text-lg leading-relaxed text-white/85 font-sans">
            Saraj Foundation works in India's underserved villages so every child can learn, grow
            healthy, and build a life full of possibility.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link to="/donate" className="btn-primary">
              Donate Now
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* Right Column: Single Saraj Children Logo Image */}
        <div className="relative min-h-[420px] sm:min-h-[500px] lg:min-h-[660px] flex items-center justify-center overflow-hidden bg-transparent">
          <img
            src={sarajChildrenLogo}
            alt="Saraj Foundation happy children smiling together"
            className="h-full w-full object-contain p-4 sm:p-8 rounded-none select-none"
          />
        </div>
      </div>
    </section>
  );
}
