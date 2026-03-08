import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-padding bg-gradient-animated relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none opacity-50" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-totonPink-dark font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
          Our story
        </p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-12 animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Toton Beauty Clinic
        </h2>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div className="relative aspect-[4/3] rounded-aesthetic overflow-hidden shadow-card animate-scale-in opacity-0 border-2 border-totonGold/30" style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}>
            <Image
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=85"
              alt="Toton Beauty Clinic - beauty and aesthetics clinic, Stapleford Lane Toton"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-totonPink-dark/40 via-transparent to-transparent" />
          </div>

          <div className="space-y-5">
            <p className="text-lg text-charcoal/90 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}>
              <strong className="text-totonPink-dark">Toton Beauty Clinic</strong> is your local beauty and aesthetics clinic on <strong className="text-totonPink-dark">107b Stapleford Lane, Toton, Beeston</strong> (Nottingham NG9 6FZ). We combine traditional beauty—facials, pedicures, gel toes (Excella Beauty Foot)—with <strong className="text-totonPink-dark">medical-grade aesthetics</strong>: Botox, dermal fillers, Radiesse, microneedling, chemical peels, Mesoten eye rejuvenation and more.
            </p>
            <p className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.45s", animationFillMode: "forwards" }}>
              We offer <strong className="text-totonPink-dark">free consultations</strong>, personalised advice and results-driven treatments. Book via <strong className="text-totonPink-dark">Fresha</strong>, Instagram DM, or call/WhatsApp <strong className="text-totonPink-dark">07584 245963</strong> (or 07875 680482). Also associated with <strong className="text-totonPink-dark">EM Beauty & Aesthetics</strong> and <strong className="text-totonPink-dark">Excella Beauty Foot</strong>. Convenient for Toton, Beeston and Chilwell Meadows.
            </p>
            <p className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}>
              Before/after results, spring offers and model calls occasionally. A welcoming, professional spot for natural enhancements and glowing skin.
            </p>
            <a href="#contact" className="inline-block btn-aesthetic bg-gradient-to-r from-totonPink to-totonPink-dark text-white font-semibold hover:shadow-cardHover hover:scale-105 transition-all duration-300 mt-2 animate-fade-in-up opacity-0 shine-hover" style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}>
              Book or get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
