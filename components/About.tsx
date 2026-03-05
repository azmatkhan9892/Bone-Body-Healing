import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-padding bg-gradient-animated relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none opacity-50" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p
          className="text-xs uppercase tracking-[0.2em] text-flame font-semibold mb-3 animate-fade-in-up opacity-0"
          style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
        >
          Our story
        </p>
        <h2
          className="heading-aesthetic text-3xl sm:text-4xl mb-12 animate-fade-in-up opacity-0"
          style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
        >
          City Restaurant
        </h2>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div
            className="relative aspect-[4/3] rounded-aesthetic overflow-hidden shadow-card animate-scale-in opacity-0 border-2 border-gold-warm/40"
            style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
          >
            <Image
              src="https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=85"
              alt="City Restaurant Nottingham - Middle Eastern and Kurdish food, Radford Road"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/40 via-transparent to-transparent" />
          </div>

          <div className="space-y-5">
            <p
              className="text-lg text-charcoal/90 leading-relaxed animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
            >
              <strong className="text-brown-dark">City Restaurant</strong> brings <strong className="text-brown-dark">authentic Kurdish & Middle Eastern cuisine</strong> to the heart of Nottingham. We&apos;re on <strong className="text-brown-dark">44–46 Radford Road</strong>, in a vibrant, multicultural neighbourhood northwest of the city—where sizzling shawarma, tender grills, and hearty rice dishes are served with warmth and tradition.
            </p>
            <p
              className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.45s", animationFillMode: "forwards" }}
            >
              Whether you <strong className="text-brown-dark">dine in</strong> or <strong className="text-brown-dark">take away</strong>, we focus on fresh ingredients, generous portions, and authentic flavours—from our vertical shawarma and full roasted chicken to okra, lentil, and fasolia soups, biryani-style rice, and fresh bread. Turkish influences meet Kurdish tradition for a truly memorable meal.
            </p>
            <p
              className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0"
              style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}
            >
              Rated around <strong className="text-brown-dark">4.5/5</strong> from hundreds of reviews—customers call us a <strong className="text-brown-dark">hidden gem</strong>. Order via <strong className="text-brown-dark">Uber Eats</strong> & <strong className="text-brown-dark">Just Eat</strong>, or visit us on Radford Road. Open daily, welcoming atmosphere.
            </p>
            <a
              href="#contact"
              className="inline-block btn-aesthetic bg-gradient-to-r from-flame to-brown text-white font-semibold hover:shadow-cardHover hover:scale-105 transition-all duration-300 mt-2 animate-fade-in-up opacity-0 shine-hover"
              style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}
            >
              Order or find us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
