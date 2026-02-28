import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1920&q=80"
          alt="The Skinologist Nottingham - glass skin facials and advanced aesthetics"
          fill
          className="object-cover object-center scale-105"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0 opacity-90 bg-[length:300%_300%] animate-gradient-shift"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(74,74,74,0.75) 0%, rgba(255,182,193,0.3) 35%, rgba(167,216,222,0.25) 65%, rgba(255,209,220,0.2) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-navy/60" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-28">
        <p
          className="text-xs uppercase tracking-[0.25em] text-blush-light/95 mb-4 font-medium animate-fade-in-up opacity-0 stagger-1"
          style={{ animationFillMode: "forwards" }}
        >
          Colwick, Nottingham
        </p>
        <h1
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] tracking-tight mb-5 text-white animate-fade-in-up opacity-0 stagger-2"
          style={{ animationFillMode: "forwards" }}
        >
          The Skinologist Nottingham
        </h1>
        <p
          className="text-lg sm:text-xl text-white/90 max-w-xl mb-10 leading-relaxed animate-fade-in-up opacity-0 stagger-3"
          style={{ animationFillMode: "forwards" }}
        >
          Nottingham&apos;s Glass Skin Facial Specialist. Medical-grade facials, advanced aesthetics & personalised skincare. DM to book.
        </p>
        <div
          className="flex flex-wrap gap-4 animate-fade-in-up opacity-0 stagger-4"
          style={{ animationFillMode: "forwards" }}
        >
          <Link
            href="#contact"
            className="btn-aesthetic bg-gradient-to-r from-blush via-blush-light to-champagne text-navy font-medium hover:shadow-glow hover:scale-105 transition-all duration-500 shine-hover"
          >
            Book now
          </Link>
          <Link
            href="#services"
            className="btn-aesthetic bg-white/15 text-white backdrop-blur-sm border-2 border-white/40 hover:bg-white/25 hover:border-blush-light hover:scale-105 transition-all duration-300"
          >
            Our services
          </Link>
        </div>
      </div>
    </section>
  );
}
