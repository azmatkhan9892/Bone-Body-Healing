import Image from "next/image";

const services = [
  {
    title: "Dermal fillers",
    description:
      "Lips, cheeks, jaw, chin, liquid rhinoplasty (non-surgical nose jobs), smile lines & facial contouring. Natural, subtle transformations and signature lip styles.",
    image: "/asset/anti-wrinkle-fillers.png",
    alt: "Dermal fillers and facial contouring",
  },
  {
    title: "Anti-wrinkle injections",
    description:
      "Anti-wrinkle injections (e.g. Botox-like) for wrinkle reduction. Quick, minimal discomfort with natural-looking results.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80",
    alt: "Anti-wrinkle treatment",
  },
  {
    title: "Microneedling & CIT",
    description:
      "Collagen Induction Therapy / microneedling for skin rejuvenation. Amazing results after multiple sessions—refined texture and glow.",
    image: "/asset/microneedling.jpg",
    alt: "Microneedling and collagen induction",
  },
  {
    title: "Facials & skincare",
    description:
      "Professional facials and skincare tailored to your skin. Clean, glowy results in a calming environment.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
    alt: "Facials and skincare",
  },
  {
    title: "Hair removal",
    description:
      "Hair removal treatments for smooth, long-lasting results. Safe and effective in a professional setting.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80",
    alt: "Hair removal treatment",
  },
  {
    title: "Body & skin treatments",
    description:
      "Body and skin treatments to enhance and rejuvenate. Comprehensive care for your skin from face to body.",
    image: "/asset/skin-boosters-rejuvenation.png",
    alt: "Body and skin treatments",
  },
  {
    title: "Makeup services",
    description:
      "Makeup services for special occasions or everyday enhancement. Pretty, natural looks to complement your aesthetic.",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80",
    alt: "Makeup services",
  },
];

const staggerDelays = ["0.1s", "0.15s", "0.2s", "0.25s", "0.3s", "0.35s", "0.4s"];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-gradient-to-b from-cream via-nude-muted/30 to-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-nude-soft/40 to-transparent pointer-events-none" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-champagne font-medium mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>What we offer</p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-charcoal via-champagne to-charcoal bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Our Services
        </h2>
        <p className="text-charcoal/75 max-w-2xl mb-14 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Dermal fillers, anti-wrinkle, microneedling, facials, hair removal, body & skin treatments, and makeup on Nuthall Road, Nottingham. Book via Fresha or DM.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <article
              key={service.title}
              className="group bg-white rounded-aesthetic overflow-hidden shadow-soft border-2 border-nude-soft/80 hover:shadow-glow hover:border-transparent hover:shadow-[0_0_0_2px_transparent,0_8px_32px_-8px_rgba(245,225,218,0.35)] relative animate-fade-in-up opacity-0 transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: staggerDelays[i], animationFillMode: "forwards" }}
            >
              <div className="absolute inset-0 rounded-aesthetic bg-gradient-to-br from-nude/20 via-transparent to-sage/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-champagne/20 to-transparent" />
                <h3 className="absolute bottom-0 left-0 right-0 p-5 font-serif text-xl font-semibold text-white drop-shadow-md">
                  {service.title}
                </h3>
              </div>
              <p className="p-5 text-charcoal/80 text-sm leading-relaxed relative">{service.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-nude-soft/80">
          <h3 className="heading-aesthetic text-lg mb-4">All our services</h3>
          <ul className="text-charcoal/75 text-sm space-y-2.5 columns-1 sm:columns-2 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-champagne mt-0.5">·</span> Dermal fillers (lips, cheeks, jaw, chin, liquid rhinoplasty, smile lines)</li>
            <li className="flex items-start gap-2"><span className="text-champagne mt-0.5">·</span> Anti-wrinkle injections</li>
            <li className="flex items-start gap-2"><span className="text-champagne mt-0.5">·</span> Collagen Induction Therapy / Microneedling</li>
            <li className="flex items-start gap-2"><span className="text-champagne mt-0.5">·</span> Facials & skincare</li>
            <li className="flex items-start gap-2"><span className="text-champagne mt-0.5">·</span> Hair removal</li>
            <li className="flex items-start gap-2"><span className="text-champagne mt-0.5">·</span> Body & skin treatments</li>
            <li className="flex items-start gap-2"><span className="text-champagne mt-0.5">·</span> Makeup services</li>
          </ul>
        </div>

        <p className="mt-12 text-sm text-charcoal/65 leading-relaxed">
          Follow us on Facebook{" "}
          <a
            href="https://www.facebook.com/EternallyYoungAesthetics"
            target="_blank"
            rel="noopener noreferrer"
            className="text-champagne font-medium underline hover:text-champagne/80 transition-colors"
          >
            Edge Aesthetics | Nottingham
          </a>
          . Book via Fresha or DM.
        </p>
      </div>
    </section>
  );
}
