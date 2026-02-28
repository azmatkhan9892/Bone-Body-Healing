import Image from "next/image";

const services = [
  {
    title: "Glass Skin Facials",
    description:
      "Nottingham's Glass Skin Facial specialist. Tailored treatments for ultra-smooth, glowing, hydrated complexion and that coveted glass skin look.",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
    alt: "Glass skin facial treatment",
  },
  {
    title: "Medical-grade facials",
    description:
      "Tailored facials using brands like Circadia / Circadia Skin UK. Professional, results-driven care for your skin.",
    image:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80",
    alt: "Medical grade facial",
  },
  {
    title: "Anti-wrinkle & dermal fillers",
    description:
      "Anti-wrinkle injections (e.g. Botox-like) and dermal fillers for natural-looking refreshment and enhancement.",
    image: "/asset/anti-wrinkle-fillers.png",
    alt: "Anti-wrinkle and filler treatments",
  },
  {
    title: "Skin boosters",
    description:
      "Skin boosters for hydration and rejuvenation. Support a dewy, healthy glow and improved skin quality.",
    image: "/asset/skin-boosters-rejuvenation.png",
    alt: "Skin boosters and rejuvenation",
  },
  {
    title: "Microneedling",
    description:
      "Microneedling for collagen stimulation, fine lines, acne, pores and scarring. Advanced skin renewal.",
    image: "/asset/microneedling.jpg",
    alt: "Microneedling treatment",
  },
  {
    title: "Advanced skin treatments",
    description:
      "Collagen boosting, acne and congestion management, pore minimization. Natural enhancements and personalised skincare.",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&q=80",
    alt: "Advanced aesthetics clinic",
  },
];

const staggerDelays = ["0.1s", "0.2s", "0.3s", "0.4s", "0.5s", "0.6s"];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-gradient-to-b from-cream via-blush-muted/30 to-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-blush-soft/40 to-transparent pointer-events-none" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-rosegold font-medium mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>What we offer</p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-navy via-rosegold to-navy bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Our Services
        </h2>
        <p className="text-charcoal/75 max-w-2xl mb-14 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Medical-grade facials, Glass Skin treatments and advanced aesthetics in Colwick, Nottingham. DM to book or use FacesConsent.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <article
              key={service.title}
              className="group bg-white rounded-aesthetic overflow-hidden shadow-soft border-2 border-blush-soft/80 hover:shadow-glow hover:border-transparent hover:shadow-[0_0_0_2px_transparent,0_8px_32px_-8px_rgba(183,110,121,0.25)] relative animate-fade-in-up opacity-0 transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: staggerDelays[i], animationFillMode: "forwards" }}
            >
              <div className="absolute inset-0 rounded-aesthetic bg-gradient-to-br from-blush/20 via-transparent to-aqua/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-rosegold/20 to-transparent" />
                <h3 className="absolute bottom-0 left-0 right-0 p-5 font-serif text-xl font-semibold text-white drop-shadow-md">
                  {service.title}
                </h3>
              </div>
              <p className="p-5 text-charcoal/80 text-sm leading-relaxed relative">{service.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-blush-soft/80">
          <h3 className="heading-aesthetic text-lg mb-4">All our services</h3>
          <ul className="text-charcoal/75 text-sm space-y-2.5 columns-1 sm:columns-2 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-rosegold mt-0.5">·</span> Glass Skin Facials</li>
            <li className="flex items-start gap-2"><span className="text-rosegold mt-0.5">·</span> Medical-grade facials (e.g. Circadia)</li>
            <li className="flex items-start gap-2"><span className="text-rosegold mt-0.5">·</span> Anti-wrinkle injections & dermal fillers</li>
            <li className="flex items-start gap-2"><span className="text-rosegold mt-0.5">·</span> Skin boosters (hydration, rejuvenation)</li>
            <li className="flex items-start gap-2"><span className="text-rosegold mt-0.5">·</span> Microneedling (collagen, fine lines, acne, pores, scarring)</li>
            <li className="flex items-start gap-2"><span className="text-rosegold mt-0.5">·</span> Advanced skin: collagen boosting, acne/congestion, pore minimization, natural enhancements</li>
          </ul>
        </div>

        <p className="mt-12 text-sm text-charcoal/65 leading-relaxed">
          Follow us on Instagram{" "}
          <a
            href="https://www.instagram.com/the_skinologist_nottingham/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-rosegold font-medium underline hover:text-rosegold/80 transition-colors"
          >
            @the_skinologist_nottingham
          </a>
          {" "}
          and TikTok{" "}
          <a
            href="https://www.tiktok.com/@theskinologistnottingham"
            target="_blank"
            rel="noopener noreferrer"
            className="text-rosegold font-medium underline hover:text-rosegold/80 transition-colors"
          >
            @theskinologistnottingham
          </a>
          . DM to book.
        </p>
      </div>
    </section>
  );
}
