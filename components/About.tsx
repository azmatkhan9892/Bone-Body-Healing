import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-padding bg-gradient-animated relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none opacity-50" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-habeshaRed font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
          Our story
        </p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-12 animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Amen Habesha Cuisine
        </h2>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div className="relative aspect-[4/3] rounded-aesthetic overflow-hidden shadow-card animate-scale-in opacity-0 border-2 border-gold/30" style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}>
            <Image
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=85"
              alt="Amen Habesha Restaurant Nottingham - Ethiopian and Habesha dining, Long Row"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-habeshaRed-dark/40 via-transparent to-transparent" />
          </div>

          <div className="space-y-5">
            <p className="text-lg text-charcoal/90 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}>
              <strong className="text-habeshaRed-dark">Amen Habesha Restaurant</strong> (Amen Habesha Cuisine) brings <strong className="text-habeshaRed-dark">authentic Ethiopian & Eritrean food</strong> to the heart of Nottingham. We&apos;re at <strong className="text-habeshaRed-dark">48 Long Row</strong>—a pedestrian-friendly street near Old Market Square—where traditional dishes are served on <strong className="text-habeshaRed-dark">injera</strong> (sour flatbread), with communal sharing, big portions, and comforting, flavourful <strong className="text-habeshaRed-dark">wats</strong> (stews).
            </p>
            <p className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.45s", animationFillMode: "forwards" }}>
              We offer plenty of <strong className="text-habeshaGreen">vegan and vegetarian</strong> options—many Ethiopian dishes are naturally plant-based. From kitfo and doro wat to misir, shiro, tibs, greens and lentils, plus sambusas and Ethiopian coffee ceremonies. Great for <strong className="text-habeshaRed-dark">groups, birthdays, graduations</strong> and cultural celebrations. <strong className="text-habeshaRed-dark">Reservations</strong> recommended—call <strong className="text-habeshaRed-dark">+44 7463 060322</strong>.
            </p>
            <p className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}>
              Praised for flavourful, filling and comforting food—HappyCow reviews highlight big portions and authentic vibes. A vibrant, welcoming spot for Habesha foodies and anyone discovering Ethiopian cuisine.
            </p>
            <a href="#contact" className="inline-block btn-aesthetic bg-gradient-to-r from-habeshaRed to-habeshaGreen text-white font-semibold hover:shadow-cardHover hover:scale-105 transition-all duration-300 mt-2 animate-fade-in-up opacity-0 shine-hover" style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}>
              Reserve or find us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
