import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-padding bg-gradient-animated relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none opacity-50" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
          Our story
        </p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-12 animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Giza Nottingham
        </h2>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div className="relative aspect-[4/3] rounded-aesthetic overflow-hidden shadow-card animate-scale-in opacity-0 border-2 border-gold/30" style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}>
            <Image
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=85"
              alt="Giza Nottingham - Egyptian street food and pharaonic-inspired interior, Radford"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-teal-dark/50 via-transparent to-transparent" />
          </div>

          <div className="space-y-5">
            <p className="text-lg text-charcoal/90 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}>
              <strong className="text-teal-dark">Giza | Egyptian Street Food | Nottingham</strong> brings <strong className="text-teal-dark">authentic Cairo-style flavours</strong> to the heart of Radford. We&apos;re at <strong className="text-teal-dark">132 Hartley Road</strong>, in a multicultural neighbourhood northwest of the city—where signature <strong className="text-teal-dark">Kushari</strong>, crispy falafel, and bold, fresh dishes are served in a stunning <strong className="text-teal-dark">pharaonic-themed</strong> space, handcrafted by the owner like a temple to transport you to Egypt.
            </p>
            <p className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.45s", animationFillMode: "forwards" }}>
              Born from passion and a love for real Egyptian street food—no gimmicks. We focus on <strong className="text-teal-dark">halal-friendly</strong> ingredients, homemade sauces, and that perfect balance of heat and sweetness. <strong className="text-teal-dark">Dine in</strong> for the full immersive vibe or <strong className="text-teal-dark">takeaway</strong> and order via <strong className="text-teal-dark">Uber Eats</strong> & <strong className="text-teal-dark">Deliveroo</strong>. Open <strong className="text-teal-dark">Wed–Sun, 4–10pm</strong>. A hidden gem and Egyptian paradise in Nottingham.
            </p>
            <p className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}>
              Highly rated—5.0 on Tripadvisor, praised on TikTok and Instagram for authenticity, juicy meats, perfect flavours, and welcoming family-like service. Great for students, halal eats, and anyone craving real Egyptian taste.
            </p>
            <a href="#contact" className="inline-block btn-aesthetic bg-gradient-to-r from-teal to-teal-dark text-white font-semibold hover:shadow-cardHover hover:scale-105 transition-all duration-300 mt-2 animate-fade-in-up opacity-0 shine-hover" style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}>
              Order or find us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
