export default function Footer() {
  return (
    <footer className="relative py-14 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-boneTeal via-charcoal to-charcoal" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-boneTeal via-boneGold to-boneGreen bg-[length:200%_100%] animate-gradient-shift" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative text-white/90 text-center">
        <p className="text-sm font-semibold mb-2 tracking-wide">
          Bone & Body Healing · 207 College Street, Long Eaton Nottingham NG10 4GF
        </p>
        <p className="text-xs text-white/70 mb-4 leading-relaxed max-w-xl mx-auto">
          Injury recovery · Thai massage, sports massage, cupping · 07501 082923 · Fresha & DM to book
        </p>
        <p className="text-xs flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a href="tel:+447501082923" className="text-boneGold hover:text-white hover:scale-105 transition-all duration-300 inline-block">07501 082923</a>
          <a href="https://www.facebook.com/Bone-Body-Healing-61569663788327" target="_blank" rel="noopener noreferrer" className="text-boneGold hover:text-white hover:scale-105 transition-all duration-300 inline-block">Facebook</a>
          <a href="mailto:boneandbodyhealing@gmail.com" className="text-boneGold hover:text-white hover:scale-105 transition-all duration-300 inline-block">Email</a>
        </p>
      </div>
    </footer>
  );
}
