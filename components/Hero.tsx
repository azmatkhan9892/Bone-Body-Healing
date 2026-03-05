import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=1920&q=85"
          alt="City Restaurant Nottingham - authentic Kurdish and Middle Eastern shawarma and grilled food"
          fill
          className="object-cover object-center scale-105"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-[length:300%_300%] animate-gradient-shift"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(44,44,44,0.75) 0%, rgba(139,69,19,0.4) 35%, rgba(255,69,0,0.2) 65%, rgba(44,44,44,0.85) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-charcoal/80" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-28 text-center md:text-left">
        <p
          className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-4 animate-fade-in-up opacity-0 stagger-1"
          style={{ animationFillMode: "forwards" }}
        >
          Radford Road, Nottingham
        </p>
        <h1
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-5 text-white drop-shadow-lg animate-fade-in-up opacity-0 stagger-2"
          style={{ animationFillMode: "forwards" }}
        >
          Authentic Kurdish
          <br />
          <span className="text-gold">& Middle Eastern</span>
          <br />
          Cuisine
        </h1>
        <p
          className="text-lg sm:text-xl text-white/95 max-w-xl mb-10 leading-relaxed animate-fade-in-up opacity-0 stagger-3"
          style={{ animationFillMode: "forwards" }}
        >
          Sizzling shawarma, tender grills, hearty rice dishes & fresh flavours. Dine in or takeaway—generous portions, authentic taste. A hidden gem in the heart of Nottingham.
        </p>
        <div
          className="flex flex-wrap gap-4 animate-fade-in-up opacity-0 stagger-4"
          style={{ animationFillMode: "forwards" }}
        >
          <Link
            href="#contact"
            className="btn-aesthetic bg-gradient-to-r from-flame via-spice to-brown text-white font-semibold hover:shadow-cardHover hover:scale-105 transition-all duration-500 shine-hover border-0"
          >
            Order now
          </Link>
          <Link
            href="#menu"
            className="btn-aesthetic bg-white/20 text-white backdrop-blur-sm border-2 border-gold/60 hover:bg-white/30 hover:border-gold hover:scale-105 transition-all duration-300"
          >
            View menu
          </Link>
        </div>
      </div>
    </section>
  );
}
