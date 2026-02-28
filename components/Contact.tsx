export default function Contact() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-gradient-to-b from-white via-blush-muted/20 to-white">
      <div className="absolute inset-0 bg-gradient-radial opacity-30 pointer-events-none" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-rosegold font-medium mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>Find us</p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-4 bg-gradient-to-r from-navy via-rosegold to-navy bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift">
          Contact & Location
        </h2>
        <p className="text-charcoal/75 mb-14 max-w-2xl leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.15s", animationFillMode: "forwards" }}>
          The Skinologist Nottingham is in Colwick Business Park, east of Nottingham city centre. Book via Instagram DM or FacesConsent.
        </p>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="rounded-aesthetic overflow-hidden shadow-card border-2 border-blush-soft/60 aspect-[4/3] min-h-[280px] animate-scale-in opacity-0 hover:shadow-glow hover:border-rosegold/30 transition-all duration-500" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            <iframe
              title="The Skinologist Nottingham - Colwick"
              src="https://maps.google.com/maps?q=52.9560,-1.0844&z=15&output=embed"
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
              <h3 className="font-serif text-lg font-semibold bg-gradient-to-r from-navy to-rosegold bg-clip-text text-transparent">
                The Skinologist Nottingham
              </h3>
              <p className="text-charcoal/80 mb-1 font-medium mt-1">
                Unit 17, Colwick Business Park
              </p>
              <p className="text-charcoal/75 text-sm mb-1">
                Private Road No. 2, Colwick
              </p>
              <p className="text-charcoal/75 text-sm mb-6">
                Nottingham, NG4 2JR, UK
              </p>
              <p className="text-charcoal/65 text-sm mb-6 leading-relaxed">
                Colwick / Sneinton / Bakersfield area, east of Nottingham city centre. Industrial/business park setting.
              </p>

              <h4 className="font-serif text-base font-semibold text-navy mt-4 mb-3">
                Book
              </h4>
              <p className="text-charcoal/75 text-sm leading-relaxed">
                DM us on Instagram or book via FacesConsent. Gift vouchers available—see our socials for promotions.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
              <a
                href="https://www.instagram.com/the_skinologist_nottingham/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-rosegold to-blush text-white font-medium rounded-aesthetic hover:shadow-glow hover:scale-105 transition-all duration-300 shine-hover"
              >
                <span>Instagram</span>
                <span className="text-xs opacity-90">@the_skinologist_nottingham</span>
              </a>
              <a
                href="https://www.tiktok.com/@theskinologistnottingham"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-navy to-navy/90 text-white font-medium rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300"
              >
                TikTok
              </a>
              <a
                href="https://www.facebook.com/theskinologistnottingham"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-navy to-navy/90 text-white font-medium rounded-aesthetic hover:shadow-soft hover:scale-105 transition-all duration-300"
              >
                Facebook
              </a>
            </div>

            <p className="text-sm text-charcoal/55 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
              THE SKINOLOGIST LTD. Nottingham&apos;s Glass Skin Facial Specialist · Medical-grade facials · Advanced aesthetics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
