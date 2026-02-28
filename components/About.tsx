import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-padding bg-gradient-animated relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none opacity-60" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        <p
          className="text-xs uppercase tracking-[0.2em] text-rosegold font-medium mb-3 animate-fade-in-up opacity-0"
          style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
        >
          About us
        </p>
        <h2
          className="heading-aesthetic text-3xl sm:text-4xl mb-12 animate-fade-in-up opacity-0"
          style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
        >
          The Skinologist Nottingham
        </h2>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div
            className="relative aspect-[4/3] rounded-aesthetic overflow-hidden shadow-card animate-scale-in opacity-0 border-2 border-blush-soft/50"
            style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
          >
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80"
              alt="The Skinologist Nottingham - Colwick"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/20 via-transparent to-blush-soft/10" />
          </div>

          <div className="space-y-5">
            <p
              className="text-lg text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
            >
              <strong className="text-navy">The Skinologist Nottingham</strong> is a specialized aesthetics and skincare clinic in <strong className="text-navy">Colwick, Nottingham</strong>—in the Colwick Business Park area east of the city centre. We focus on medical-grade facials, skin rejuvenation, and injectable treatments for ultra-smooth, glowing &quot;glass skin&quot; results.
            </p>
            <p
              className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.45s", animationFillMode: "forwards" }}
            >
              Owner and practitioner <strong className="text-navy">Bec</strong> is a passionate aesthetician, skin specialist, and Glass Skin Facial expert with extensive experience in makeup and skin. We use tailored treatments and brands like <strong className="text-navy">Circadia</strong>, offering natural enhancements and personalised skincare for consistent, glowy results.
            </p>
            <p
              className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}
            >
              The clinic is registered as <strong className="text-navy">THE SKINOLOGIST LTD</strong>. Book via Instagram DM or platforms like FacesConsent. Premium, results-focused care in a calm, professional setting.
            </p>
            <a
              href="#contact"
              className="inline-block btn-aesthetic bg-gradient-to-r from-rosegold via-blush to-rosegold text-white hover:shadow-glow hover:scale-105 transition-all duration-300 mt-2 animate-fade-in-up opacity-0 shine-hover"
              style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}
            >
              DM to book
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
