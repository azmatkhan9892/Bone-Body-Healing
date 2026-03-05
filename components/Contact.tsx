export default function Contact() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-gradient-to-b from-white via-cream/50 to-white">
      <div className="absolute inset-0 bg-gradient-radial opacity-30 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-flame font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>Find us</p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-brown-dark via-gold to-brown-dark bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Contact & Location
        </h2>
        <p className="text-charcoal/80 mb-14 max-w-2xl leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}>
          City Restaurant is on Radford Road, Nottingham—dine in or order via Uber Eats and Just Eat. Open daily, generous portions, authentic Kurdish & Middle Eastern flavours.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="rounded-aesthetic overflow-hidden shadow-card border-2 border-brown/20 aspect-[4/3] min-h-[280px] animate-scale-in opacity-0 hover:shadow-cardHover hover:border-gold-warm/40 transition-all duration-500" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            <iframe
              title="City Restaurant - 44-46 Radford Road, Nottingham"
              src="https://maps.google.com/maps?q=44+Radford+Road+Nottingham+NG7+5FT&z=16&output=embed"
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
              <h3 className="font-serif text-xl font-bold bg-gradient-to-r from-brown-dark to-flame bg-clip-text text-transparent">
                City Restaurant
              </h3>
              <p className="text-charcoal/85 mb-1 font-semibold mt-1">
                44–46 Radford Road
              </p>
              <p className="text-charcoal/80 text-sm mb-1">
                Radford, Nottingham
              </p>
              <p className="text-charcoal/80 text-sm mb-4">
                NG7 5FT, United Kingdom
              </p>
              <p className="text-charcoal/70 text-sm mb-6 leading-relaxed">
                Busy street in a diverse, multicultural neighbourhood northwest of Nottingham city centre. Plenty of ethnic food spots and shops nearby.
              </p>

              <h4 className="font-serif text-base font-semibold text-brown-dark mt-4 mb-3">
                Contact & hours
              </h4>
              <p className="text-charcoal/80 text-sm mb-1 leading-relaxed">
                <a href="tel:+447588866080" className="text-flame font-semibold hover:underline">+44 7588 866080</a>
              </p>
              <p className="text-charcoal/80 text-sm mb-4 leading-relaxed">
                Open approximately <strong>11:00 AM – 10:00 PM</strong> daily (Mon–Sun). Confirm via delivery apps or call.
              </p>
              <p className="text-charcoal/80 text-sm leading-relaxed">
                Order on <strong>Uber Eats</strong> and <strong>Just Eat</strong> for delivery or collection. Dine in welcome.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
              <a
                href="https://www.ubereats.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-flame to-brown text-white font-semibold rounded-aesthetic hover:shadow-cardHover hover:scale-105 transition-all duration-300 shine-hover"
              >
                Order on Uber Eats
              </a>
              <a
                href="https://www.just-eat.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-charcoal text-white font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300"
              >
                Order on Just Eat
              </a>
              <a
                href="https://www.facebook.com/City.Restaurant.Nottingham"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-brown-dark text-white font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300"
              >
                Facebook
              </a>
            </div>

            <p className="text-sm text-charcoal/60 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
              City Restaurant Nottingham · Authentic Kurdish cuisine in the heart of Nottingham · Dine-in & takeaway · 44–46 Radford Road NG7 5FT.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
