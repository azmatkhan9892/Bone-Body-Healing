import Image from "next/image";

const menuCategories = [
  {
    title: "Rice & curry platters",
    description:
      "Multiple curries with rice, coconut sambol, seeni sambol and sides. Hearty, authentic Ceylon-style platters—bold spices and fresh ingredients.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=85",
    alt: "Sri Lankan rice and curry platter",
  },
  {
    title: "Hoppers",
    description:
      "Appam-style bowl-shaped pancakes, often with egg or chicken. A Sri Lankan favourite—crispy edges, soft centre, perfect with sambol.",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=85",
    alt: "Sri Lankan hoppers",
  },
  {
    title: "Kottu roti",
    description:
      "Chopped roti stir-fried with veggies, meat or egg. Iconic Sri Lankan street food—sizzling, spicy and satisfying.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=85",
    alt: "Kottu roti",
  },
  {
    title: "Devilled dishes",
    description:
      "Spicy stir-fries: devilled chicken, prawns, squid. Bold, tangy and packed with flavour—a Ceylon classic.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=85",
    alt: "Devilled chicken or seafood",
  },
  {
    title: "String hoppers & lamprais",
    description:
      "Idiyappam (string hoppers) and lamprais—rice and curries wrapped in banana leaf. Traditional, aromatic and filling.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=85",
    alt: "String hoppers and lamprais",
  },
  {
    title: "Starters & desserts",
    description:
      "Vadai, cutlets, short eats; desserts like watalappan (coconut custard) and faluda. Sweet and savoury Ceylon treats.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=85",
    alt: "Sri Lankan short eats and desserts",
  },
];

const staggerDelays = ["0.1s", "0.18s", "0.26s", "0.34s", "0.42s", "0.5s"];

export default function Menu() {
  return (
    <section id="menu" className="section-padding bg-gradient-to-b from-cream via-creamDark/50 to-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-ceylonGreen/10 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-ceylonGreen font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
          What we serve
        </p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-ceylonGreen-dark via-gold to-ceylonRed bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Our Menu
        </h2>
        <p className="text-charcoal/80 max-w-2xl mb-14 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Authentic Sri Lankan (Ceylon) cuisine. Rice & curry, hoppers, kottu roti, devilled items, string hoppers, lamprais, vadai, cutlets and desserts. Bold spices, coconut, hearty portions.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuCategories.map((item, i) => (
            <article
              key={item.title}
              className="group bg-white rounded-aesthetic overflow-hidden shadow-soft border-2 border-ceylonGreen/10 hover:shadow-cardHover hover:border-ceylonGreen/30 relative animate-fade-in-up opacity-0 transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: staggerDelays[i], animationFillMode: "forwards" }}
            >
              <div className="absolute inset-0 rounded-aesthetic bg-gradient-to-br from-ceylonGreen/10 via-transparent to-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ceylonGreen-dark/80 via-ceylonGreen/20 to-transparent" />
                <h3 className="absolute bottom-0 left-0 right-0 p-5 font-serif text-xl font-bold text-white drop-shadow-md">
                  {item.title}
                </h3>
              </div>
              <p className="p-5 text-charcoal/85 text-sm leading-relaxed relative">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-ceylonGreen/20">
          <h3 className="heading-aesthetic text-lg mb-4">Menu highlights</h3>
          <ul className="text-charcoal/80 text-sm space-y-2.5 columns-1 sm:columns-2 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-ceylonGreen mt-0.5">·</span> Rice & curry with coconut sambol, seeni sambol</li>
            <li className="flex items-start gap-2"><span className="text-ceylonGreen mt-0.5">·</span> Hoppers (egg or chicken)</li>
            <li className="flex items-start gap-2"><span className="text-ceylonGreen mt-0.5">·</span> Kottu roti (veggie, meat or egg)</li>
            <li className="flex items-start gap-2"><span className="text-ceylonGreen mt-0.5">·</span> Devilled chicken, prawns, squid</li>
            <li className="flex items-start gap-2"><span className="text-ceylonGreen mt-0.5">·</span> String hoppers, lamprais (banana leaf parcels)</li>
            <li className="flex items-start gap-2"><span className="text-ceylonGreen mt-0.5">·</span> Vadai, cutlets, short eats; watalappan, faluda</li>
          </ul>
        </div>

        <p className="mt-12 text-sm text-charcoal/70 leading-relaxed">
          Find us on Google Maps in Hyson Green / Forest Fields (NG7). Orders and opening hours via Maps or delivery apps. CEYLON PEARL LTD · Nottingham.
        </p>
      </div>
    </section>
  );
}
