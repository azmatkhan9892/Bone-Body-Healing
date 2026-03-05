import Image from "next/image";

const services = [
  {
    title: "Dermal fillers",
    description:
      "Lips, cheeks/apples, jaw, chin, Russian technique, liquid rhinoplasty-style, mini face lift & structural restoration. Volume restoration for ageing—subtle, natural-looking enhancement.",
    image: "/asset/anti-wrinkle-fillers.png",
    alt: "Dermal fillers and facial contouring",
  },
  {
    title: "Anti-wrinkle injections",
    description:
      "Botox-style anti-wrinkle injections for smoother skin, softer lines and a youthful glow. Wrinkle reduction with a consultation-first, nurse-led approach.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80",
    alt: "Anti-wrinkle treatment",
  },
  {
    title: "Skin rejuvenation & wellness",
    description:
      "Skin rejuvenation and wellness treatments for a healthy, refreshed complexion. Professional care in a luxury clinical setting.",
    image: "/asset/skin-boosters-rejuvenation.png",
    alt: "Skin rejuvenation and wellness",
  },
  {
    title: "Precision enhancements",
    description:
      "Subtle lifts, contouring and full-face harmony. Cheek refresh, lip top-ups, natural results—never overdone. Precision enhancements tailored to you.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
    alt: "Precision enhancements and facial harmony",
  },
];

const staggerDelays = ["0.1s", "0.2s", "0.3s", "0.4s"];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-gradient-to-b from-white via-clinical-gray/50 to-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-blush-soft/30 to-transparent pointer-events-none" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-gold font-medium mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>What we offer</p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-navy via-gold to-navy bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Our Services
        </h2>
        <p className="text-charcoal/75 max-w-2xl mb-14 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Nurse-led medical aesthetics in West Bridgford. Dermal fillers, anti-wrinkle, skin rejuvenation & precision enhancements. Consultation-first. Book at agclinic.co.uk or DM.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <article
              key={service.title}
              className="group bg-white rounded-aesthetic overflow-hidden shadow-soft border-2 border-blush-soft/80 hover:shadow-glow hover:border-transparent hover:shadow-[0_0_0_2px_transparent,0_8px_32px_-8px_rgba(248,200,220,0.3)] relative animate-fade-in-up opacity-0 transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: staggerDelays[i], animationFillMode: "forwards" }}
            >
              <div className="absolute inset-0 rounded-aesthetic bg-gradient-to-br from-blush/20 via-transparent to-sage/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-champagne/20 to-transparent" />
                <h3 className="absolute bottom-0 left-0 right-0 p-5 font-serif text-xl font-semibold text-white drop-shadow-md">
                  {service.title}
                </h3>
              </div>
              <p className="p-5 text-charcoal/80 text-sm leading-relaxed relative">{service.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-clinical-grayMid/80">
          <h3 className="heading-aesthetic text-lg mb-4">All our services</h3>
          <ul className="text-charcoal/75 text-sm space-y-2.5 columns-1 sm:columns-2 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-gold mt-0.5">·</span> Dermal fillers (lips, cheeks, jaw, chin, Russian technique, liquid rhinoplasty, mini face lift, volume restoration)</li>
            <li className="flex items-start gap-2"><span className="text-gold mt-0.5">·</span> Anti-wrinkle injections (Botox-style)</li>
            <li className="flex items-start gap-2"><span className="text-gold mt-0.5">·</span> Skin rejuvenation & wellness</li>
            <li className="flex items-start gap-2"><span className="text-gold mt-0.5">·</span> Precision enhancements, subtle lifts & contouring, full-face harmony</li>
            <li className="flex items-start gap-2"><span className="text-gold mt-0.5">·</span> Model slots occasionally at discounted rates (training/content)</li>
          </ul>
        </div>

        <p className="mt-12 text-sm text-charcoal/65 leading-relaxed">
          Follow us on Instagram{" "}
          <a
            href="https://www.instagram.com/agclinics/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold font-medium underline hover:text-gold/80 transition-colors"
          >
            @agclinics
          </a>
          {" "}
          and Facebook{" "}
          <a
            href="https://www.facebook.com/AG-Clinics-61581819383460"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold font-medium underline hover:text-gold/80 transition-colors"
          >
            AG Clinics | West Bridgford
          </a>
          . Book at agclinic.co.uk, Setmore or Fresha.
        </p>
      </div>
    </section>
  );
}
