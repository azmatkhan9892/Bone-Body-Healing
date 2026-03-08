export default function Contact() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-gradient-to-b from-white via-cream/50 to-white">
      <div className="absolute inset-0 bg-gradient-radial opacity-30 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-boneTeal font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>Find us</p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-boneTeal via-boneGold to-boneGreen bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Contact & Location
        </h2>
        <p className="text-charcoal/80 mb-14 max-w-2xl leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}>
          Bone & Body Healing is at 207 College Street, Long Eaton (NG10 4GF). Book via Fresha, call 07501 082923 or DM.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="rounded-aesthetic overflow-hidden shadow-card border-2 border-boneTeal/20 aspect-[4/3] min-h-[280px] animate-scale-in opacity-0 hover:shadow-cardHover hover:border-boneGold/40 transition-all duration-500" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            <iframe
              title="Bone & Body Healing - College Street, Long Eaton Nottingham"
              src="https://maps.google.com/maps?q=52.9085,-1.2861&z=16&output=embed"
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
              <h3 className="font-serif text-xl font-bold bg-gradient-to-r from-boneTeal to-boneGreen bg-clip-text text-transparent">
                Bone & Body Healing
              </h3>
              <p className="text-charcoal/85 mb-1 font-semibold mt-1">207 College Street</p>
              <p className="text-charcoal/80 text-sm mb-1">Long Eaton, Nottingham</p>
              <p className="text-charcoal/80 text-sm mb-4">NG10 4GF, United Kingdom</p>
              <p className="text-charcoal/70 text-sm mb-6 leading-relaxed">
                Long Eaton / Toton / Beeston border area. Injury specialist · BSc Sport & Exercise. Sessions by appointment (e.g. Mon–Fri ~9–5).
              </p>

              <h4 className="font-serif text-base font-semibold text-boneTeal mt-4 mb-3">Contact</h4>
              <p className="text-charcoal/80 text-sm mb-1 leading-relaxed">
                <a href="tel:+447501082923" className="text-boneTeal font-semibold hover:underline">07501 082923</a> (inquiries & bookings)
              </p>
              <p className="text-charcoal/80 text-sm mb-4 leading-relaxed">
                <a href="mailto:boneandbodyhealing@gmail.com" className="text-boneTeal font-semibold hover:underline">boneandbodyhealing@gmail.com</a>. Book via Fresha or DM on Facebook. Check socials for hours.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
              <a href="https://www.facebook.com/Bone-Body-Healing-61569663788327" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-boneTeal to-boneGreen text-white font-semibold rounded-aesthetic hover:shadow-cardHover hover:scale-105 transition-all duration-300 shine-hover">
                Facebook
              </a>
              <a href="tel:+447501082923" className="inline-flex items-center gap-2 px-5 py-3 bg-boneGold text-charcoal font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300">
                Call 07501 082923
              </a>
              <a href="https://www.fresha.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 bg-boneGreen text-white font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300">
                Book on Fresha
              </a>
              <a href="mailto:boneandbodyhealing@gmail.com" className="inline-flex items-center gap-2 px-5 py-3 bg-charcoal text-white font-semibold rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300">
                Email
              </a>
            </div>

            <p className="text-sm text-charcoal/60 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
              Bone & Body Healing · Injury recovery, massage & therapy · 207 College Street Long Eaton NG10 4GF.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
