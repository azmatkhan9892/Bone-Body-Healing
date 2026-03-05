export default function Contact() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-gradient-to-b from-white via-cream/50 to-white">
      <div className="absolute inset-0 bg-gradient-radial opacity-30 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-habeshaRed font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>Find us</p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-habeshaRed-dark via-gold to-habeshaGreen bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Contact & Location
        </h2>
        <p className="text-charcoal/80 mb-14 max-w-2xl leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}>
          Amen Habesha is on Long Row, in central Nottingham near Old Market Square. Reservations recommended for groups and events.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="rounded-aesthetic overflow-hidden shadow-card border-2 border-habeshaRed/20 aspect-[4/3] min-h-[280px] animate-scale-in opacity-0 hover:shadow-cardHover hover:border-gold/40 transition-all duration-500" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            <iframe
              title="Amen Habesha Restaurant - 48 Long Row, Nottingham"
              src="https://maps.google.com/maps?q=52.9538,-1.1515&z=16&output=embed"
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
              <h3 className="font-serif text-xl font-bold bg-gradient-to-r from-habeshaRed-dark to-habeshaGreen bg-clip-text text-transparent">
                Amen Habesha Restaurant
              </h3>
              <p className="text-charcoal/85 mb-1 font-semibold mt-1">48 Long Row</p>
              <p className="text-charcoal/80 text-sm mb-1">Nottingham</p>
              <p className="text-charcoal/80 text-sm mb-4">NG1 6JB, United Kingdom</p>
              <p className="text-charcoal/70 text-sm mb-6 leading-relaxed">
                Pedestrian-friendly street in the heart of Nottingham, near Old Market Square. Central location with shops and eateries.
              </p>

              <h4 className="font-serif text-base font-semibold text-habeshaRed-dark mt-4 mb-3">Contact & hours</h4>
              <p className="text-charcoal/80 text-sm mb-1 leading-relaxed">
                <a href="tel:+447463060322" className="text-habeshaRed font-semibold hover:underline">+44 7463 060322</a> (reservations & inquiries)
              </p>
              <p className="text-charcoal/80 text-sm mb-4 leading-relaxed">
                <strong>Mon:</strong> 11:00 AM – 9:00 PM · <strong>Tue:</strong> 11:00 AM – 10:00 PM · <strong>Wed–Sun:</strong> similar or extended (e.g. up to 10:00 PM or later for events). Check socials for updates.
              </p>
              <p className="text-charcoal/80 text-sm leading-relaxed">
                Reservations recommended, especially for groups or special occasions. Listed on HappyCow for vegan-friendly options.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
              <a href="https://www.instagram.com/amenhabesha_" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-habeshaRed to-habeshaGreen text-white font-semibold rounded-aesthetic hover:shadow-cardHover hover:scale-105 transition-all duration-300 shine-hover">
                Instagram @amenhabesha_
              </a>
              <a href="https://www.tiktok.com/@amenhabesharestaurant" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-charcoal text-white font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300">
                TikTok
              </a>
              <a href="tel:+447463060322" className="inline-flex items-center gap-2 px-5 py-3 bg-gold text-charcoal font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300">
                Call to reserve
              </a>
            </div>

            <p className="text-sm text-charcoal/60 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
              Amen Habesha Cuisine · Authentic Ethiopian & Eritrean · Injera, wats, kitfo, vegan-friendly · 48 Long Row NG1 6JB.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
