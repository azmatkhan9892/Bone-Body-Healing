export default function Contact() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-gradient-to-b from-white via-cream/50 to-white">
      <div className="absolute inset-0 bg-gradient-radial opacity-30 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-teal font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>Find us</p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-teal-dark via-gold to-teal-dark bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Contact & Location
        </h2>
        <p className="text-charcoal/80 mb-14 max-w-2xl leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}>
          Giza is on Hartley Road, Radford—dine in our pharaonic-inspired space or order via Uber Eats and Deliveroo. Open Wed–Sun, 4–10pm.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="rounded-aesthetic overflow-hidden shadow-card border-2 border-teal/20 aspect-[4/3] min-h-[280px] animate-scale-in opacity-0 hover:shadow-cardHover hover:border-gold/40 transition-all duration-500" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            <iframe
              title="Giza Egyptian Street Food - 132 Hartley Road, Nottingham"
              src="https://maps.google.com/maps?q=52.9605,-1.1762&z=16&output=embed"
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
              <h3 className="font-serif text-xl font-bold bg-gradient-to-r from-teal-dark to-teal bg-clip-text text-transparent">
                Giza | Egyptian Street Food
              </h3>
              <p className="text-charcoal/85 mb-1 font-semibold mt-1">132 Hartley Road</p>
              <p className="text-charcoal/80 text-sm mb-1">Radford, Nottingham</p>
              <p className="text-charcoal/80 text-sm mb-4">NG7 3AQ, United Kingdom</p>
              <p className="text-charcoal/70 text-sm mb-6 leading-relaxed">
                Radford / Hyson Green area—multicultural neighbourhood northwest of Nottingham city centre. Near Radford Road, diverse eateries and a standout pharaonic-themed interior.
              </p>

              <h4 className="font-serif text-base font-semibold text-teal-dark mt-4 mb-3">Hours & order</h4>
              <p className="text-charcoal/80 text-sm mb-4 leading-relaxed">
                <strong>Wednesday – Sunday: 4:00 PM – 10:00 PM</strong> (closed Monday & Tuesday). Hours may vary for Ramadan or events—check socials or delivery apps.
              </p>
              <p className="text-charcoal/80 text-sm leading-relaxed">
                Order on <strong>Uber Eats</strong> and <strong>Deliveroo</strong> for delivery or collection. Inquiries via Instagram or Facebook <strong>@gizanottingham</strong>.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
              <a href="https://www.ubereats.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-teal to-teal-dark text-white font-semibold rounded-aesthetic hover:shadow-cardHover hover:scale-105 transition-all duration-300 shine-hover">
                Order on Uber Eats
              </a>
              <a href="https://www.deliveroo.co.uk" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-charcoal text-white font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300">
                Order on Deliveroo
              </a>
              <a href="https://www.instagram.com/gizanottingham" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-gold-pharaoh to-gold text-charcoal font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300">
                Instagram @gizanottingham
              </a>
              <a href="https://www.facebook.com/gizanottingham" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-teal-dark text-white font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300">
                Facebook
              </a>
              <a href="https://www.tiktok.com/@gizanottingham" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-teal-dark text-white font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300">
                TikTok
              </a>
            </div>

            <p className="text-sm text-charcoal/60 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
              Giza Nottingham · Authentic Egyptian street food with a modern fusion twist · Kushari, falafel, that real Cairo flavour · 132 Hartley Road NG7 3AQ.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
