export default function Footer() {
  return (
    <footer className="relative py-14 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-totonPink-dark via-charcoal to-charcoal" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-totonPink via-totonGold to-totonMint bg-[length:200%_100%] animate-gradient-shift" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative text-white/90 text-center">
        <p className="text-sm font-semibold mb-2 tracking-wide">
          Toton Beauty Clinic · 107b Stapleford Lane, Toton Beeston Nottingham NG9 6FZ
        </p>
        <p className="text-xs text-white/70 mb-4 leading-relaxed max-w-xl mx-auto">
          Beauty & aesthetics · Botox, fillers, Radiesse, facials, pedicures · 07584 245963 · Fresha & DM to book
        </p>
        <p className="text-xs flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a href="tel:+447584245963" className="text-totonGold hover:text-white hover:scale-105 transition-all duration-300 inline-block">07584 245963</a>
          <a href="https://www.instagram.com/totonbeautyclinic" target="_blank" rel="noopener noreferrer" className="text-totonGold hover:text-white hover:scale-105 transition-all duration-300 inline-block">@totonbeautyclinic</a>
          <a href="https://www.facebook.com/Toton-Beauty-Clinic-100083069805295" target="_blank" rel="noopener noreferrer" className="text-totonGold hover:text-white hover:scale-105 transition-all duration-300 inline-block">Facebook</a>
        </p>
      </div>
    </footer>
  );
}
