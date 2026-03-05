import Image from "next/image";

const menuCategories = [
  {
    title: "Shawarma",
    description:
      "Thinly sliced Middle Eastern shawarma from our vertical grill, served with fresh salad and warm bread. A signature favourite.",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=85",
    alt: "Shawarma with salad and bread",
  },
  {
    title: "Grills & roasted",
    description:
      "Full roasted chicken, grilled meats, and sizzling platters. Tender, flavourful, and cooked to perfection.",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=600&q=85",
    alt: "Grilled meats and roasted chicken",
  },
  {
    title: "Rice dishes & soups",
    description:
      "Okra, lentil, potato, fasolia, chickpea soups and biryani-style rice. Hearty, authentic, and comforting.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=85",
    alt: "Rice and Middle Eastern soups",
  },
  {
    title: "Sides & bread",
    description:
      "Rice, naans, chips, and fresh bread to complete your meal. Perfect with any main.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=85",
    alt: "Naan and sides",
  },
  {
    title: "Kids menu",
    description:
      "Meals with chips and drink for the little ones. Family-friendly options everyone enjoys.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=85",
    alt: "Kids meal",
  },
  {
    title: "Kozi & platters",
    description:
      "Specialty Kurdish Kozi chicken, platters, and bread-based favourites. Authentic taste, generous portions.",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=85",
    alt: "Middle Eastern platter",
  },
];

const staggerDelays = ["0.1s", "0.18s", "0.26s", "0.34s", "0.42s", "0.5s"];

export default function Menu() {
  return (
    <section id="menu" className="section-padding bg-gradient-to-b from-cream via-creamDark/50 to-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-flame/10 to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-flame font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
          What we serve
        </p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-brown-dark via-flame to-brown-dark bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Our Menu
        </h2>
        <p className="text-charcoal/80 max-w-2xl mb-14 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Authentic Kurdish and Middle Eastern flavours—shawarma, grills, rice dishes, soups, sides, and kids meals. Fresh ingredients, hearty portions, and a welcoming atmosphere on Radford Road.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuCategories.map((item, i) => (
            <article
              key={item.title}
              className="group bg-white rounded-aesthetic overflow-hidden shadow-soft border-2 border-brown/10 hover:shadow-cardHover hover:border-flame/30 relative animate-fade-in-up opacity-0 transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: staggerDelays[i], animationFillMode: "forwards" }}
            >
              <div className="absolute inset-0 rounded-aesthetic bg-gradient-to-br from-flame/10 via-transparent to-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/80 via-brown/20 to-transparent" />
                <h3 className="absolute bottom-0 left-0 right-0 p-5 font-serif text-xl font-bold text-white drop-shadow-md">
                  {item.title}
                </h3>
              </div>
              <p className="p-5 text-charcoal/85 text-sm leading-relaxed relative">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 pt-10 border-t border-brown/20">
          <h3 className="heading-aesthetic text-lg mb-4">Menu highlights</h3>
          <ul className="text-charcoal/80 text-sm space-y-2.5 columns-1 sm:columns-2 leading-relaxed">
            <li className="flex items-start gap-2"><span className="text-flame mt-0.5">·</span> Shawarma (vertical grill, salad & bread)</li>
            <li className="flex items-start gap-2"><span className="text-flame mt-0.5">·</span> Full roasted chicken & grilled meats</li>
            <li className="flex items-start gap-2"><span className="text-flame mt-0.5">·</span> Rice dishes & biryani-style options</li>
            <li className="flex items-start gap-2"><span className="text-flame mt-0.5">·</span> Soups: okra, lentil, potato, fasolia, chickpeas</li>
            <li className="flex items-start gap-2"><span className="text-flame mt-0.5">·</span> Sides: rice, naans, chips</li>
            <li className="flex items-start gap-2"><span className="text-flame mt-0.5">·</span> Kids menu (meals with chips & drink)</li>
            <li className="flex items-start gap-2"><span className="text-flame mt-0.5">·</span> Kozi chicken, platters, bread-based items</li>
          </ul>
        </div>

        <p className="mt-12 text-sm text-charcoal/70 leading-relaxed">
          Order for delivery or collection via{" "}
          <a
            href="https://www.ubereats.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-flame font-semibold underline hover:text-spice transition-colors"
          >
            Uber Eats
          </a>
          {" "}
          and{" "}
          <a
            href="https://www.just-eat.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-flame font-semibold underline hover:text-spice transition-colors"
          >
            Just Eat
          </a>
          . Full menus and prices on the apps. Dine in at 44–46 Radford Road.
        </p>
      </div>
    </section>
  );
}
