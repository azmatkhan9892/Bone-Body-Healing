export default function Footer() {
  return (
    <footer className="relative py-14 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brown-dark via-brown-dark to-charcoal" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-flame via-gold-warm to-brown bg-[length:200%_100%] animate-gradient-shift" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative text-white/90 text-center">
        <p className="text-sm font-semibold mb-2 tracking-wide">
          City Restaurant · 44–46 Radford Road, Nottingham NG7 5FT
        </p>
        <p className="text-xs text-white/70 mb-4 leading-relaxed max-w-xl mx-auto">
          Authentic Kurdish & Middle Eastern · Shawarma · Grills · Rice & soups · Dine-in & takeaway · Order on Uber Eats & Just Eat
        </p>
        <p className="text-xs flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a
            href="tel:+447588866080"
            className="text-gold-warm hover:text-gold hover:scale-105 transition-all duration-300 inline-block"
          >
            +44 7588 866080
          </a>
          <a
            href="https://www.ubereats.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-warm hover:text-gold hover:scale-105 transition-all duration-300 inline-block"
          >
            Uber Eats
          </a>
          <a
            href="https://www.just-eat.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-warm hover:text-gold hover:scale-105 transition-all duration-300 inline-block"
          >
            Just Eat
          </a>
          <a
            href="https://www.facebook.com/City.Restaurant.Nottingham"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold-warm hover:text-gold hover:scale-105 transition-all duration-300 inline-block"
          >
            Facebook
          </a>
        </p>
      </div>
    </footer>
  );
}
