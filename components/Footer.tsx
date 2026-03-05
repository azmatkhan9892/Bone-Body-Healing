export default function Footer() {
  return (
    <footer className="relative py-14 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-teal-dark via-teal-dark to-charcoal" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal via-gold to-teal-dark bg-[length:200%_100%] animate-gradient-shift" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative text-white/90 text-center">
        <p className="text-sm font-semibold mb-2 tracking-wide">
          Giza · 132 Hartley Road, Radford, Nottingham NG7 3AQ
        </p>
        <p className="text-xs text-white/70 mb-4 leading-relaxed max-w-xl mx-auto">
          Egyptian Street Food · Kushari · Falafel · Chicken bowls · Burgers · Munch boxes · Wed–Sun 4–10pm · Order on Uber Eats & Deliveroo
        </p>
        <p className="text-xs flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a href="https://www.ubereats.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-white hover:scale-105 transition-all duration-300 inline-block">Uber Eats</a>
          <a href="https://www.deliveroo.co.uk" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-white hover:scale-105 transition-all duration-300 inline-block">Deliveroo</a>
          <a href="https://www.instagram.com/gizanottingham" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-white hover:scale-105 transition-all duration-300 inline-block">@gizanottingham</a>
          <a href="https://www.facebook.com/gizanottingham" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-white hover:scale-105 transition-all duration-300 inline-block">Facebook</a>
          <a href="https://www.tiktok.com/@gizanottingham" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-white hover:scale-105 transition-all duration-300 inline-block">TikTok</a>
        </p>
      </div>
    </footer>
  );
}
