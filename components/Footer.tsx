export default function Footer() {
  return (
    <footer className="relative py-14 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-habeshaRed-dark via-charcoal to-charcoal" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-habeshaRed via-gold to-habeshaGreen bg-[length:200%_100%] animate-gradient-shift" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative text-white/90 text-center">
        <p className="text-sm font-semibold mb-2 tracking-wide">
          Amen Habesha · 48 Long Row, Nottingham NG1 6JB
        </p>
        <p className="text-xs text-white/70 mb-4 leading-relaxed max-w-xl mx-auto">
          Ethiopian & Habesha cuisine · Injera platters · Wats · Kitfo · Vegan-friendly · Reservations +44 7463 060322
        </p>
        <p className="text-xs flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a href="tel:+447463060322" className="text-gold hover:text-white hover:scale-105 transition-all duration-300 inline-block">+44 7463 060322</a>
          <a href="https://www.instagram.com/amenhabesha_" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-white hover:scale-105 transition-all duration-300 inline-block">@amenhabesha_</a>
          <a href="https://www.tiktok.com/@amenhabesharestaurant" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-white hover:scale-105 transition-all duration-300 inline-block">TikTok</a>
        </p>
      </div>
    </footer>
  );
}
