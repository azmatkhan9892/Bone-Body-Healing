import Image from "next/image";

const menuCategories = [
  {
    title: "Injera platters & wats",
    description:
      "Traditional platters on injera (sour flatbread) with various wats—doro wat (chicken stew), misir wat (lentil), shiro (chickpea/pea flour), tibs (sautéed meat/veg). Communal, flavourful, filling.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=85",
    alt: "Ethiopian injera platter with wats",
  },
  {
    title: "Kitfo",
    description:
      "Spicy beef—minced meat served raw or lightly cooked. Celebrated at events like Kitfo Fest. Bold spices, authentic Habesha style. A signature dish.",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&q=85",
    alt: "Kitfo Ethiopian dish",
  },
  {
    title: "Doro wat & meat wats",
    description:
      "Doro wat—Ethiopian chicken stew—and other meat wats. Rich, spicy, comforting. Served with injera.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=85",
    alt: "Doro wat chicken stew",
  },
  {
    title: "Vegan & vegetarian",
    description:
      "Lentils, greens (gomen), cabbage, mushrooms, misir wat, shiro. Naturally plant-based—flavourful, filling, big portions.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=85",
    alt: "Ethiopian vegan dishes",
  },
  {
    title: "Sambusas",
    description:
      "Crispy, spiced pastries—perfect starters or snacks. Traditional Ethiopian/Eritrean favourite.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=85",
    alt: "Sambusas",
  },
  {
    title: "Ethiopian coffee",
    description:
      "Bean-to-brew Ethiopian coffee ceremonies. Shared experiences—aromatic, traditional, perfect after a meal. Often featured on TikTok and at special moments.",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=85",
    alt: "Ethiopian coffee ceremony",
  },
];

const staggerDelays = ["0.1s", "0.18s", "0.26s", "0.34s", "0.42s", "0.5s"];

export default function Menu() {
  return (
    <section id="menu" className="section-padding bg-gradient-to-b from-cream via-creamDark/50 to-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-habeshaRed/10 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-habeshaRed font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
          What we serve
        </p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-habeshaRed-dark via-gold to-habeshaGreen bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Our Menu
        </h2>
        <p className="text-charcoal/80 max-w-2xl mb-14 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Authentic Ethiopian and Eritrean cuisine. Injera-based platters, wats (stews), kitfo, doro wat, vegan/veggie options, sambusas and Ethiopian coffee. Family-style sharing, bold spices, big portions.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuCategories.map((item, i) => (
            <article
              key={item.title}
              className="group bg-white rounded-aesthetic overflow-hidden shadow-soft border-2 border-habeshaRed/10 hover:shadow-cardHover hover:border-habeshaRed/30 relative animate-fade-in-up opacity-0 transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: staggerDelays[i], animationFillMode: "forwards" }}
            >
              <div className="absolute inset-0 rounded-aesthetic bg-gradient-to-br from-habeshaRed/10 via-transparent to-habeshaGreen/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-habeshaRed-dark/80 via-habeshaRed/20 to-transparent" />
                <h3 className="absolute bottom-0 left-0 right-0 p-5 font-serif text-xl font-bold text-white drop-shadow-md">
                  {item.title}
                </h3>
              </div>
              <p className="p-5 text-charcoal/85 text-sm leading-relaxed relative">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-habeshaRed/20">
          <h3 className="heading-aesthetic text-lg mb-4">Menu highlights</h3>
          <ul className="text-charcoal/80 text-sm space-y-2.5 columns-1 sm:columns-2 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-habeshaRed mt-0.5">·</span> Injera platters with wats (doro wat, misir wat, shiro, tibs)</li>
            <li className="flex items-start gap-2"><span className="text-habeshaRed mt-0.5">·</span> Kitfo (spicy beef, raw or lightly cooked; Kitfo Fest)</li>
            <li className="flex items-start gap-2"><span className="text-habeshaRed mt-0.5">·</span> Vegan/veggie: lentils, greens (gomen), cabbage, mushrooms</li>
            <li className="flex items-start gap-2"><span className="text-habeshaRed mt-0.5">·</span> Sambusas</li>
            <li className="flex items-start gap-2"><span className="text-habeshaRed mt-0.5">·</span> Ethiopian coffee ceremonies</li>
            <li className="flex items-start gap-2"><span className="text-habeshaRed mt-0.5">·</span> Great for groups, birthdays, graduations & Meskel</li>
          </ul>
        </div>

        <p className="mt-12 text-sm text-charcoal/70 leading-relaxed">
          Reservations recommended—call <a href="tel:+447463060322" className="text-habeshaRed font-semibold hover:underline">+44 7463 060322</a>. Find us on Instagram <strong>@amenhabesha_</strong> and TikTok <strong>@amenhabesharestaurant</strong>. 48 Long Row, Nottingham.
        </p>
      </div>
    </section>
  );
}
