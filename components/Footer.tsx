export default function Footer() {
  return (
    <footer className="relative py-14 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navyDark via-navyDark to-navyDark/95" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-nude via-champagne to-blush bg-[length:200%_100%] animate-gradient-shift" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative text-white/85 text-center">
        <p className="text-sm font-medium mb-2 tracking-wide">
          Edge Aesthetics · Nuthall Road, Nottingham NG8 5DY
        </p>
        <p className="text-xs text-white/60 mb-4 leading-relaxed max-w-xl mx-auto">
          Dermal fillers · Anti-wrinkle · Microneedling · Facials & skincare · Hair removal · Body & skin · Makeup · Book via Fresha or DM
        </p>
        <p className="text-xs flex flex-wrap justify-center gap-x-4 gap-y-1">
          <a
            href="https://www.facebook.com/EternallyYoungAesthetics"
            target="_blank"
            rel="noopener noreferrer"
            className="text-nude-light hover:text-white hover:scale-105 transition-all duration-300 inline-block"
          >
            Facebook · Edge Aesthetics
          </a>
          <a
            href="tel:+447362417883"
            className="text-nude-light hover:text-white hover:scale-105 transition-all duration-300 inline-block"
          >
            +44 7362 417883
          </a>
        </p>
      </div>
    </footer>
  );
}
