export default function Contact() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-gradient-to-b from-white via-nude-muted/20 to-white">
      <div className="absolute inset-0 bg-gradient-radial opacity-30 pointer-events-none" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-champagne font-medium mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>Find us</p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-charcoal via-champagne to-charcoal bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Contact & Location
        </h2>
        <p className="text-charcoal/75 mb-14 max-w-2xl leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}>
          Edge Aesthetics is on Nuthall Road, Nottingham (Nuthall / Aspley / Bobbers Mill, NG8). Book via Fresha, phone, or DM.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="rounded-aesthetic overflow-hidden shadow-card border-2 border-nude-soft/60 aspect-[4/3] min-h-[280px] animate-scale-in opacity-0 hover:shadow-glow hover:border-champagne/30 transition-all duration-500" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            <iframe
              title="Edge Aesthetics - Nuthall Road, Nottingham"
              src="https://maps.google.com/maps?q=52.9733,-1.1862&z=15&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[280px]"
            />
          </div>

          <div className="flex flex-col justify-center gap-8">
            <div className="animate-fade-in-up opacity-0" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
              <h3 className="font-serif text-lg font-semibold bg-gradient-to-r from-charcoal to-champagne bg-clip-text text-transparent">
                Edge Aesthetics
              </h3>
              <p className="text-charcoal/80 mb-1 font-medium mt-1">
                Nuthall Road
              </p>
              <p className="text-charcoal/75 text-sm mb-1">
                Nottingham, NG8 5DY
              </p>
              <p className="text-charcoal/75 text-sm mb-6">
                United Kingdom
              </p>
              <p className="text-charcoal/65 text-sm mb-6 leading-relaxed">
                Nuthall / Aspley / Bobbers Mill area, western Nottingham. Commercial/residential area along Nuthall Road.
              </p>

              <h4 className="font-serif text-base font-semibold text-charcoal mt-4 mb-3">
                Book
              </h4>
              <p className="text-charcoal/75 text-sm mb-2 leading-relaxed">
                <a href="tel:+447362417883" className="text-champagne font-medium hover:underline">+44 7362 417883</a>
              </p>
              <p className="text-charcoal/75 text-sm leading-relaxed">
                Book via <strong>Fresha</strong>, phone, or DM on socials. Consultations and specials available—see our Facebook for updates.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
              <a
                href="https://www.facebook.com/EternallyYoungAesthetics"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-nude to-champagne text-charcoal font-medium rounded-aesthetic hover:shadow-glow hover:scale-105 transition-all duration-300 shine-hover"
              >
                <span>Facebook</span>
                <span className="text-xs opacity-90">Edge Aesthetics | Nottingham</span>
              </a>
              <a
                href="https://www.fresha.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-charcoal to-charcoal/90 text-white font-medium rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300"
              >
                Book on Fresha
              </a>
            </div>

            <p className="text-sm text-charcoal/55 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
              Edge Aesthetics · Eternally Young Aesthetics · Natural enhancements & advanced aesthetics on Nuthall Road, Nottingham.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
