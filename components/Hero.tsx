import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1920&q=85"
          alt="Toton Beauty Clinic - beauty and aesthetics, Toton Beeston Nottingham"
          fill
          className="object-cover object-center scale-105"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-[length:300%_300%] animate-gradient-shift"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(0,0,0,0.35) 0%, rgba(248,200,220,0.25) 40%, rgba(212,175,55,0.1) 70%, rgba(0,0,0,0.85) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-charcoal/85" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-28 text-center md:text-left">
        <p className="text-xs uppercase tracking-[0.3em] text-totonGold font-semibold mb-4 animate-fade-in-up opacity-0 stagger-1" style={{ animationFillMode: "forwards" }}>
          107b Stapleford Lane · Toton, Beeston · Nottingham NG9 6FZ
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-5 text-white drop-shadow-lg animate-fade-in-up opacity-0 stagger-2" style={{ animationFillMode: "forwards" }}>
          Beauty & Aesthetics
          <br />
          <span className="text-totonPink">& Toton</span>
          <br />
          Beauty Clinic
        </h1>
        <p className="text-lg sm:text-xl text-white/95 max-w-xl mb-10 leading-relaxed animate-fade-in-up opacity-0 stagger-3" style={{ animationFillMode: "forwards" }}>
          Botox, dermal fillers, Radiesse, facials, microneedling, skin treatments & pedicures. Free consultations—results-driven care in a welcoming suburban spot.
        </p>
        <div className="flex flex-wrap gap-4 animate-fade-in-up opacity-0 stagger-4" style={{ animationFillMode: "forwards" }}>
          <Link href="#contact" className="btn-aesthetic bg-gradient-to-r from-totonPink to-totonPink-dark text-white font-semibold hover:shadow-cardHover hover:scale-105 transition-all duration-500 shine-hover border-0">
            Book a consultation
          </Link>
          <Link href="#services" className="btn-aesthetic bg-white/20 text-white backdrop-blur-sm border-2 border-totonGold/70 hover:bg-white/30 hover:border-totonGold hover:scale-105 transition-all duration-300">
            View services
          </Link>
        </div>
      </div>
    </section>
  );
}
