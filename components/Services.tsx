import Image from "next/image";

const services = [
  {
    title: "Aesthetic injectables",
    description:
      "Botox (anti-wrinkle, brow lifts, full-face), dermal fillers, and Radiesse for volume and skin benefits. Natural-looking results and free consultations.",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80",
    alt: "Botox and dermal fillers",
  },
  {
    title: "Skin treatments",
    description:
      "Mesoten/eye rejuvenation for dark circles and puffiness, microneedling, chemical peels, dermaplaning, microdermabrasion, acne facials and men's facials.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
    alt: "Skin treatments and facials",
  },
  {
    title: "Facials & beauty basics",
    description:
      "Various facials, facial extractions, and pampering. Professional care for a refreshed, glowing complexion.",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80",
    alt: "Facials and beauty treatments",
  },
  {
    title: "Pedicures & gel toes",
    description:
      "Excella Beauty Foot—pedicures, gel toes and foot care. The perfect escape for pampering and well-groomed feet.",
    image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&q=80",
    alt: "Pedicures and gel toes",
  },
];

const staggerDelays = ["0.1s", "0.18s", "0.26s", "0.34s"];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-gradient-to-b from-white via-cream/50 to-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-totonPink/20 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-totonPink-dark font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>What we offer</p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-totonPink-dark via-totonGold to-totonMint bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Our Services
        </h2>
        <p className="text-charcoal/80 max-w-2xl mb-14 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Beauty and aesthetics in Toton, Beeston. Botox, fillers, Radiesse, facials, microneedling, skin treatments, pedicures and more. Free consultations. Book via Fresha, call 07584 245963 or DM.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <article
              key={service.title}
              className="group bg-white rounded-aesthetic overflow-hidden shadow-soft border-2 border-totonPink/20 hover:shadow-cardHover hover:border-totonPink/40 relative animate-fade-in-up opacity-0 transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: staggerDelays[i], animationFillMode: "forwards" }}
            >
              <div className="absolute inset-0 rounded-aesthetic bg-gradient-to-br from-totonPink/20 via-transparent to-totonMint/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-totonPink-dark/70 via-totonGold/20 to-transparent" />
                <h3 className="absolute bottom-0 left-0 right-0 p-5 font-serif text-xl font-semibold text-white drop-shadow-md">
                  {service.title}
                </h3>
              </div>
              <p className="p-5 text-charcoal/80 text-sm leading-relaxed relative">{service.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-totonPink/20">
          <h3 className="heading-aesthetic text-lg mb-4">All our services</h3>
          <ul className="text-charcoal/75 text-sm space-y-2.5 columns-1 sm:columns-2 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-totonPink-dark mt-0.5">·</span> Botox (anti-wrinkle, brow lifts, full-face), dermal fillers, Radiesse</li>
            <li className="flex items-start gap-2"><span className="text-totonPink-dark mt-0.5">·</span> Mesoten/eye rejuvenation, microneedling, peels, dermaplaning, microdermabrasion</li>
            <li className="flex items-start gap-2"><span className="text-totonPink-dark mt-0.5">·</span> Facials, extractions, acne facials, men's facials</li>
            <li className="flex items-start gap-2"><span className="text-totonPink-dark mt-0.5">·</span> Pedicures, gel toes (Excella Beauty Foot)</li>
            <li className="flex items-start gap-2"><span className="text-totonPink-dark mt-0.5">·</span> Spring offers, model calls; free consultations</li>
          </ul>
        </div>

        <p className="mt-12 text-sm text-charcoal/65 leading-relaxed">
          Book via <a href="https://www.fresha.com" target="_blank" rel="noopener noreferrer" className="text-totonPink-dark font-semibold hover:underline">Fresha</a>, call <a href="tel:+447584245963" className="text-totonPink-dark font-semibold hover:underline">07584 245963</a> or WhatsApp. Instagram <a href="https://www.instagram.com/totonbeautyclinic" target="_blank" rel="noopener noreferrer" className="text-totonPink-dark font-semibold hover:underline">@totonbeautyclinic</a> and Facebook for offers and DM bookings.
        </p>
      </div>
    </section>
  );
}
