import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&q=85"
          alt="Bone & Body Healing - massage and therapy, Long Eaton Nottingham"
          fill
          className="object-cover object-center scale-105"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-[length:300%_300%] animate-gradient-shift"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(0,0,0,0.4) 0%, rgba(0,128,128,0.25) 50%, rgba(0,0,0,0.88) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-charcoal/85" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-28 text-center md:text-left">
        <p className="text-xs uppercase tracking-[0.3em] text-boneGold font-semibold mb-4 animate-fade-in-up opacity-0 stagger-1" style={{ animationFillMode: "forwards" }}>
          207 College Street · Long Eaton · Nottingham NG10 4GF
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-5 text-white drop-shadow-lg animate-fade-in-up opacity-0 stagger-2" style={{ animationFillMode: "forwards" }}>
          Injury Recovery
          <br />
          <span className="text-boneTeal-light">& Body</span>
          <br />
          Healing
        </h1>
        <p className="text-lg sm:text-xl text-white/95 max-w-xl mb-10 leading-relaxed animate-fade-in-up opacity-0 stagger-3" style={{ animationFillMode: "forwards" }}>
          Thai massage, sports massage, cupping therapy & body rehabilitation. Recover, restore, and move better—personalized care for muscle, joint and mobility.
        </p>
        <div className="flex flex-wrap gap-4 animate-fade-in-up opacity-0 stagger-4" style={{ animationFillMode: "forwards" }}>
          <Link href="#contact" className="btn-aesthetic bg-gradient-to-r from-boneTeal to-boneGreen text-white font-semibold hover:shadow-cardHover hover:scale-105 transition-all duration-500 shine-hover border-0">
            Book a session
          </Link>
          <Link href="#services" className="btn-aesthetic bg-white/20 text-white backdrop-blur-sm border-2 border-boneGold/70 hover:bg-white/30 hover:border-boneGold hover:scale-105 transition-all duration-300">
            View services
          </Link>
        </div>
      </div>
    </section>
  );
}
