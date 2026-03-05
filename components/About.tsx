import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-padding bg-gradient-animated relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none opacity-50" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-ceylonGreen font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
          Our story
        </p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-12 animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Ceylon Pearl
        </h2>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div className="relative aspect-[4/3] rounded-aesthetic overflow-hidden shadow-card animate-scale-in opacity-0 border-2 border-gold/30" style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}>
            <Image
              src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=85"
              alt="Ceylon Pearl Nottingham - Sri Lankan Ceylon dining, Hyson Green"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ceylonGreen-dark/40 via-transparent to-transparent" />
          </div>

          <div className="space-y-5">
            <p className="text-lg text-charcoal/90 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}>
              <strong className="text-ceylonGreen-dark">Ceylon Pearl</strong> brings <strong className="text-ceylonGreen-dark">authentic Sri Lankan (Ceylon) food</strong> to Nottingham&apos;s diverse Hyson Green and Radford area. We specialise in <strong className="text-ceylonGreen-dark">rice & curry platters</strong>, <strong className="text-ceylonGreen-dark">hoppers</strong>, <strong className="text-ceylonGreen-dark">kottu roti</strong>, <strong className="text-ceylonGreen-dark">string hoppers</strong>, devilled dishes and more—bold spices, coconut influences, and hearty portions typical of Ceylon cuisine.
            </p>
            <p className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.45s", animationFillMode: "forwards" }}>
              Part of Nottingham&apos;s vibrant South Asian food scene, we offer takeaway and likely dine-in. From coconut sambol and seeni sambol to lamprais in banana leaf, vadai, cutlets and desserts like watalappan—fresh ingredients and authentic flavours. <strong className="text-ceylonGreen-dark">CEYLON PEARL LTD</strong> (registered 2023). Check Google Maps or delivery apps for current hours and orders.
            </p>
            <p className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}>
              Great for takeaway and delivery in the NG7 area; a tropical, homely spot for anyone discovering Sri Lankan cuisine.
            </p>
            <a href="#contact" className="inline-block btn-aesthetic bg-gradient-to-r from-ceylonGreen to-ceylonGreen-dark text-white font-semibold hover:shadow-cardHover hover:scale-105 transition-all duration-300 mt-2 animate-fade-in-up opacity-0 shine-hover" style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}>
              Find us & order
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
