import Image from "next/image";

const menuCategories = [
  {
    title: "Kushari / Koshari",
    description:
      "Our signature dish. Layers of pasta, rice, lentils, chickpeas, crispy onions and tomato sauce—traditional Egyptian comfort food. Authentic taste and perfect heat balance.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=85",
    alt: "Kushari Egyptian comfort food",
  },
  {
    title: "Falafel",
    description:
      "Fresh, crispy falafel—a street food classic. Perfect with salads and sauces. Bold, homemade flavours.",
    image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=85",
    alt: "Crispy falafel",
  },
  {
    title: "Egyptian Chicken Bowl",
    description:
      "Juicy, spiced chicken strips in a loaded bowl. Fresh ingredients, that real Cairo flavour. Also try our Chicken Bowl options.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=85",
    alt: "Egyptian chicken bowl",
  },
  {
    title: "Beef Liver Bowl",
    description:
      "Rich, tender beef liver prepared the Egyptian way. Bold and satisfying.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=85",
    alt: "Beef liver bowl",
  },
  {
    title: "Loaded Munch Box",
    description:
      "Mix of fries, burgers, sides—perfect for sharing. Our popular loaded Egyptian munch box. Great value, great taste.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=85",
    alt: "Loaded munch box",
  },
  {
    title: "Giza Burger & Mother Cooker",
    description:
      "Giza Burger: smashed double beef, cheese, onions, lettuce, tomatoes, pickles, signature sauce + fries. Mother Cooker: spicy options available. Juicy, bold, unforgettable.",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=600&q=85",
    alt: "Giza Burger",
  },
  {
    title: "Sides & fusion",
    description:
      "Creamy mac & cheese with an Egyptian twist, house fries, and more. The perfect add-ons to any meal.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=85",
    alt: "Mac and cheese and fries",
  },
  {
    title: "Bowls & platters",
    description:
      "Fresh bowls and platters with vibrant flavours. Homemade sauces, sweetness and texture—authentic Egyptian street food style.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=85",
    alt: "Egyptian bowls and platters",
  },
];

const staggerDelays = ["0.1s", "0.16s", "0.22s", "0.28s", "0.34s", "0.4s", "0.46s", "0.52s"];

export default function Menu() {
  return (
    <section id="menu" className="section-padding bg-gradient-to-b from-cream via-creamDark/50 to-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-teal/10 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
          What we serve
        </p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-teal-dark via-gold to-teal-dark bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Our Menu
        </h2>
        <p className="text-charcoal/80 max-w-2xl mb-14 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Authentic Egyptian flavours with a modern fusion twist. Kushari, falafel, chicken bowls, burgers, munch boxes & more. Fresh, bold, that real Cairo flavour. Affordable and halal-friendly.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuCategories.map((item, i) => (
            <article
              key={item.title}
              className="group bg-white rounded-aesthetic overflow-hidden shadow-soft border-2 border-teal/10 hover:shadow-cardHover hover:border-teal/30 relative animate-fade-in-up opacity-0 transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: staggerDelays[i], animationFillMode: "forwards" }}
            >
              <div className="absolute inset-0 rounded-aesthetic bg-gradient-to-br from-teal/10 via-transparent to-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-dark/80 via-teal/20 to-transparent" />
                <h3 className="absolute bottom-0 left-0 right-0 p-5 font-serif text-xl font-bold text-white drop-shadow-md">
                  {item.title}
                </h3>
              </div>
              <p className="p-5 text-charcoal/85 text-sm leading-relaxed relative">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-teal/20">
          <h3 className="heading-aesthetic text-lg mb-4">Menu highlights</h3>
          <ul className="text-charcoal/80 text-sm space-y-2.5 columns-1 sm:columns-2 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5">·</span> Classic Kushari (pasta, rice, lentils, chickpeas, crispy onions, tomato sauce)</li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5">·</span> Falafel (fresh, crispy)</li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5">·</span> Egyptian Chicken Bowl / Chicken strips</li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5">·</span> Beef Liver Bowl</li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5">·</span> Loaded Egyptian Munch Box</li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5">·</span> Giza Burger (smashed double beef, cheese, signature sauce + fries)</li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5">·</span> Mother Cooker burger (spicy options)</li>
            <li className="flex items-start gap-2"><span className="text-teal mt-0.5">·</span> Mac & cheese (Egyptian twist), house fries, bowls & platters</li>
          </ul>
        </div>

        <p className="mt-12 text-sm text-charcoal/70 leading-relaxed">
          Order for delivery or collection via{" "}
          <a href="https://www.ubereats.com" target="_blank" rel="noopener noreferrer" className="text-teal font-semibold underline hover:text-teal-dark transition-colors">Uber Eats</a>
          {" "}and{" "}
          <a href="https://www.deliveroo.co.uk" target="_blank" rel="noopener noreferrer" className="text-teal font-semibold underline hover:text-teal-dark transition-colors">Deliveroo</a>.
          Full menus and prices on the apps. Dine in at 132 Hartley Road. Wed–Sun 4–10pm.
        </p>
      </div>
    </section>
  );
}
