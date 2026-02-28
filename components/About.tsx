import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-padding bg-gradient-animated relative overflow-hidden">
      {/* Subtle radial gradient overlay */}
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
          Saint Beauty Clinic
        </h2>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div
            className="relative aspect-[4/3] rounded-aesthetic overflow-hidden shadow-card animate-scale-in opacity-0 border-2 border-blush-soft/50"
            style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
          >
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80"
              alt="Saint Beauty Clinic - Mapperley Nottingham"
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
              <strong className="text-navy">Saint Beauty Clinic</strong> is an aesthetic and beauty clinic in the <strong className="text-navy">Mapperley / Woodthorpe</strong> area of Nottingham, UK—near Mapperley Top and the Plains Road vicinity. We combine traditional beauty services with non-surgical medical-grade treatments.
            </p>
            <p
              className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.45s", animationFillMode: "forwards" }}
            >
              Our clinic is one of the first in Nottingham to offer <strong className="text-navy">fat freezing (cryolipolysis)</strong>, alongside anti-wrinkle injections, dermal fillers, skin boosters, BBL treatments, and under-eye rejuvenation. All aesthetic procedures are performed by a <strong className="text-navy">GPhC-registered medic</strong>, so you get professional, results-driven care in a welcoming setting.
            </p>
            <p
              className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}
            >
              We also offer pampering beauty services—think nails and lashes—under our &quot;Honey Pot Nails and Beauty&quot; branding. Saint Beauty Clinic is your perfect escape to get pampered while enjoying advanced aesthetics when you want them.
            </p>
            <a
              href="#contact"
              className="inline-block btn-aesthetic bg-gradient-to-r from-rosegold via-blush to-rosegold text-white hover:shadow-glow hover:scale-105 transition-all duration-300 mt-2 animate-fade-in-up opacity-0 shine-hover"
              style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
