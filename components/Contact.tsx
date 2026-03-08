export default function Contact() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-gradient-to-b from-white via-cream/50 to-white">
      <div className="absolute inset-0 bg-gradient-radial opacity-30 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-totonPink-dark font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>Find us</p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-totonPink-dark via-totonGold to-totonMint bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Contact & Location
        </h2>
        <p className="text-charcoal/80 mb-14 max-w-2xl leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}>
          Toton Beauty Clinic is at 107b Stapleford Lane, Toton, Beeston (NG9 6FZ). Free consultations—book via Fresha, call or WhatsApp.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="rounded-aesthetic overflow-hidden shadow-card border-2 border-totonPink/20 aspect-[4/3] min-h-[280px] animate-scale-in opacity-0 hover:shadow-cardHover hover:border-totonGold/40 transition-all duration-500" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            <iframe
              title="Toton Beauty Clinic - Stapleford Lane, Toton Beeston Nottingham"
              src="https://maps.google.com/maps?q=52.9077,-1.2592&z=16&output=embed"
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
              <h3 className="font-serif text-xl font-bold bg-gradient-to-r from-totonPink-dark to-totonMint bg-clip-text text-transparent">
                Toton Beauty Clinic
              </h3>
              <p className="text-charcoal/85 mb-1 font-semibold mt-1">107b Stapleford Lane</p>
              <p className="text-charcoal/80 text-sm mb-1">Toton, Beeston, Nottingham</p>
              <p className="text-charcoal/80 text-sm mb-4">NG9 6FZ, United Kingdom</p>
              <p className="text-charcoal/70 text-sm mb-6 leading-relaxed">
                Convenient suburban location for Toton, Beeston and Chilwell Meadows. EM Beauty & Aesthetics · Excella Beauty Foot.
              </p>

              <h4 className="font-serif text-base font-semibold text-totonPink-dark mt-4 mb-3">Contact</h4>
              <p className="text-charcoal/80 text-sm mb-1 leading-relaxed">
                <a href="tel:+447584245963" className="text-totonPink-dark font-semibold hover:underline">07584 245963</a> (main—bookings, WhatsApp, inquiries)
              </p>
              <p className="text-charcoal/80 text-sm mb-1 leading-relaxed">
                <a href="tel:+447875680482" className="text-totonPink-dark font-semibold hover:underline">07875 680482</a> · Landline <a href="tel:+441158089926" className="text-totonPink-dark font-semibold hover:underline">0115 808 9926</a>
              </p>
              <p className="text-charcoal/80 text-sm mb-4 leading-relaxed">
                Free consultations. Book via Fresha, Instagram DM or call. Check socials for opening hours and offers.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
              <a href="https://www.instagram.com/totonbeautyclinic" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-totonPink to-totonPink-dark text-white font-semibold rounded-aesthetic hover:shadow-cardHover hover:scale-105 transition-all duration-300 shine-hover">
                Instagram @totonbeautyclinic
              </a>
              <a href="https://www.facebook.com/Toton-Beauty-Clinic-100083069805295" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-charcoal text-white font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300">
                Facebook
              </a>
              <a href="tel:+447584245963" className="inline-flex items-center gap-2 px-5 py-3 bg-totonGold text-charcoal font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300">
                Call or WhatsApp
              </a>
              <a href="https://www.fresha.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-totonMint text-charcoal font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300">
                Book on Fresha
              </a>
            </div>

            <p className="text-sm text-charcoal/60 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
              Toton Beauty Clinic · Beauty & aesthetics · Botox, fillers, Radiesse, facials, pedicures · 107b Stapleford Lane NG9 6FZ.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
