export default function Footer() {
  return (
    <footer className="relative py-14 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy to-navy/95" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blush via-lavender to-rosegold bg-[length:200%_100%] animate-gradient-shift" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative text-white/85 text-center">
        <p className="text-sm font-medium mb-2 tracking-wide">
          Saint Beauty Clinic · Mapperley Top, Nottingham
        </p>
        <p className="text-xs text-white/60 mb-4 leading-relaxed max-w-xl mx-auto">
          Medical-grade aesthetics · Fat freezing · Injectables · Skin boosters · Nails & lashes · GPhC-registered
        </p>
        <p className="text-xs flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a
            href="https://www.instagram.com/saint_beauty_clinic/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blush-light hover:text-white hover:scale-105 transition-all duration-300 inline-block"
          >
            @saint_beauty_clinic
          </a>
          <a
            href="https://www.facebook.com/SaintBeautyClinic"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blush-light hover:text-white hover:scale-105 transition-all duration-300 inline-block"
          >
            Facebook
          </a>
        </p>
      </div>
    </footer>
  );
}
