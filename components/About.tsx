import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-padding bg-gradient-animated relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none opacity-60" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        <p
          className="text-xs uppercase tracking-[0.2em] text-champagne font-medium mb-3 animate-fade-in-up opacity-0"
          style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
        >
          About us
        </p>
        <h2
          className="heading-aesthetic text-3xl sm:text-4xl mb-12 animate-fade-in-up opacity-0"
          style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
        >
          Edge Aesthetics
        </h2>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div
            className="relative aspect-[4/3] rounded-aesthetic overflow-hidden shadow-card animate-scale-in opacity-0 border-2 border-nude-soft/50"
            style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
          >
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80"
              alt="Edge Aesthetics Nottingham - Nuthall Road"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 via-transparent to-nude-soft/10" />
          </div>

          <div className="space-y-5">
            <p
              className="text-lg text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
            >
              <strong className="text-charcoal">Edge Aesthetics</strong> (also known as <strong className="text-charcoal">Eternally Young Aesthetics</strong>) is a beauty salon and advanced aesthetics clinic on <strong className="text-charcoal">Nuthall Road, Nottingham</strong>—in the Nuthall / Aspley / Bobbers Mill area (NG8). We specialize in non-surgical cosmetic enhancements, injectables, and skin treatments with a focus on <strong className="text-charcoal">natural-looking results</strong> and enhancing your natural beauty.
            </p>
            <p
              className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.45s", animationFillMode: "forwards" }}
            >
              We offer dermal fillers (lips, cheeks, jaw, chin, liquid rhinoplasty, smile lines), anti-wrinkle injections, collagen induction therapy & microneedling, facials, hair removal, body & skin treatments, and makeup. Our ethos: <strong className="text-charcoal">enhance, empower, and embrace your natural beauty</strong>—pretty, natural enhancements with minimal discomfort and amazing results.
            </p>
            <p
              className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}
            >
              Book via <strong className="text-charcoal">Fresha</strong>, phone, or DM. High praise in reviews—100% recommend. Quick, professional treatments in a welcoming setting.
            </p>
            <a
              href="#contact"
              className="inline-block btn-aesthetic bg-gradient-to-r from-nude via-champagne to-blush text-charcoal font-medium hover:shadow-glow hover:scale-105 transition-all duration-300 mt-2 animate-fade-in-up opacity-0 shine-hover"
              style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}
            >
              Book on Fresha
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
