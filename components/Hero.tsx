import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1544025162-d76694265947?w=1920&q=85"
          alt="Giza Nottingham - authentic Egyptian street food, Kushari and Cairo flavours"
          fill
          className="object-cover object-center scale-105"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-[length:300%_300%] animate-gradient-shift"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(0,0,0,0.6) 0%, rgba(0,128,128,0.3) 40%, rgba(255,215,0,0.15) 70%, rgba(0,0,0,0.8) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-charcoal/85" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-28 text-center md:text-left">
        <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-4 animate-fade-in-up opacity-0 stagger-1" style={{ animationFillMode: "forwards" }}>
          Hartley Road, Radford · Nottingham
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-5 text-white drop-shadow-lg animate-fade-in-up opacity-0 stagger-2" style={{ animationFillMode: "forwards" }}>
          Egyptian Street Food
          <br />
          <span className="text-gold">with that real</span>
          <br />
          Cairo flavour
        </h1>
        <p className="text-lg sm:text-xl text-white/95 max-w-xl mb-10 leading-relaxed animate-fade-in-up opacity-0 stagger-3" style={{ animationFillMode: "forwards" }}>
          Signature Kushari, crispy falafel, juicy chicken bowls & loaded munch boxes. Authentic flavours, bold & fresh. Dine in our pharaonic-inspired space or order on Uber Eats & Deliveroo.
        </p>
        <div className="flex flex-wrap gap-4 animate-fade-in-up opacity-0 stagger-4" style={{ animationFillMode: "forwards" }}>
          <Link href="#contact" className="btn-aesthetic bg-gradient-to-r from-teal via-teal-nile to-teal-dark text-white font-semibold hover:shadow-cardHover hover:scale-105 transition-all duration-500 shine-hover border-0">
            Order now
          </Link>
          <Link href="#menu" className="btn-aesthetic bg-white/20 text-white backdrop-blur-sm border-2 border-gold/70 hover:bg-white/30 hover:border-gold hover:scale-105 transition-all duration-300">
            View menu
          </Link>
        </div>
      </div>
    </section>
  );
}
