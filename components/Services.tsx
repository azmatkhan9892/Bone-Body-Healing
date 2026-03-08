import Image from "next/image";

const services = [
  {
    title: "Professional Thai massage",
    description:
      "Traditional Thai massage for relaxation, flexibility and recovery. Tailored to your needs—ease tightness, improve mobility and restore balance.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80",
    alt: "Thai massage therapy",
  },
  {
    title: "Sports & deep tissue massage",
    description:
      "Sports and deep tissue massage for athletes and anyone with muscle tension, knots or post-exercise recovery. Evidence-based, hands-on therapy.",
    image: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80",
    alt: "Sports and deep tissue massage",
  },
  {
    title: "Cupping therapy",
    description:
      "Cupping for muscle tension, recovery and relaxation. Not just for athletes—helps with constant tightness from sitting, stress and postural issues.",
    image: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=600&q=80",
    alt: "Cupping therapy",
  },
  {
    title: "Body alignment & recovery",
    description:
      "Body alignments, joint corrections and personalized sessions to recover, restore and move better. Address weakness, imbalance and mobility.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
    alt: "Body alignment and recovery",
  },
];

const staggerDelays = ["0.1s", "0.18s", "0.26s", "0.34s"];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-gradient-to-b from-white via-cream/50 to-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-boneTeal/20 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-boneTeal font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>What we offer</p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-boneTeal via-boneGold to-boneGreen bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Our Services
        </h2>
        <p className="text-charcoal/80 max-w-2xl mb-14 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Injury recovery and therapy in Long Eaton, Nottingham. Thai massage, sports massage, cupping, body alignments. BSc Sport & Exercise. Book via Fresha, call 07501 082923 or DM.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <article
              key={service.title}
              className="group bg-white rounded-aesthetic overflow-hidden shadow-soft border-2 border-boneTeal/20 hover:shadow-cardHover hover:border-boneTeal/40 relative animate-fade-in-up opacity-0 transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: staggerDelays[i], animationFillMode: "forwards" }}
            >
              <div className="absolute inset-0 rounded-aesthetic bg-gradient-to-br from-boneTeal/20 via-transparent to-boneGreen/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-boneTeal/70 via-boneGold/20 to-transparent" />
                <h3 className="absolute bottom-0 left-0 right-0 p-5 font-serif text-xl font-semibold text-white drop-shadow-md">
                  {service.title}
                </h3>
              </div>
              <p className="p-5 text-charcoal/80 text-sm leading-relaxed relative">{service.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-boneTeal/20">
          <h3 className="heading-aesthetic text-lg mb-4">All our services</h3>
          <ul className="text-charcoal/75 text-sm space-y-2.5 columns-1 sm:columns-2 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-boneTeal mt-0.5">·</span> Professional Thai massage</li>
            <li className="flex items-start gap-2"><span className="text-boneTeal mt-0.5">·</span> Sports/deep tissue massage</li>
            <li className="flex items-start gap-2"><span className="text-boneTeal mt-0.5">·</span> Cupping therapy (muscle tension, recovery, relaxation)</li>
            <li className="flex items-start gap-2"><span className="text-boneTeal mt-0.5">·</span> Body alignments, joint corrections, wellness massages</li>
            <li className="flex items-start gap-2"><span className="text-boneTeal mt-0.5">·</span> Gift vouchers (e.g. spend £20 get £10 free); Mon–Fri by appointment</li>
          </ul>
        </div>

        <p className="mt-12 text-sm text-charcoal/65 leading-relaxed">
          Book via <a href="https://www.fresha.com" target="_blank" rel="noopener noreferrer" className="text-boneTeal font-semibold hover:underline">Fresha</a>, call <a href="tel:+447501082923" className="text-boneTeal font-semibold hover:underline">07501 082923</a>, or DM on Facebook. Email boneandbodyhealing@gmail.com.
        </p>
      </div>
    </section>
  );
}
