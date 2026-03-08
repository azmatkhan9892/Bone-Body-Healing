import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="section-padding bg-gradient-animated relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial pointer-events-none opacity-50" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <p className="text-xs uppercase tracking-[0.2em] text-boneTeal font-semibold mb-3 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
          Our story
        </p>
        <h2 className="heading-aesthetic text-3xl sm:text-4xl mb-12 animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
          Bone & Body Healing
        </h2>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          <div className="relative aspect-[4/3] rounded-aesthetic overflow-hidden shadow-card animate-scale-in opacity-0 border-2 border-boneGold/30" style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}>
            <Image
              src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=85"
              alt="Bone & Body Healing - massage and therapy clinic, Long Eaton Nottingham"
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-boneTeal/40 via-transparent to-transparent" />
          </div>

          <div className="space-y-5">
            <p className="text-lg text-charcoal/90 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}>
              <strong className="text-boneTeal">Bone & Body Healing</strong> is a wellness and therapy clinic at <strong className="text-boneTeal">207 College Street, Long Eaton</strong> (Nottingham NG10 4GF), specializing in <strong className="text-boneTeal">injury recovery</strong>, massage and body rehabilitation. Led by an injury specialist with a <strong className="text-boneTeal">BSc Honours in Sport & Exercise</strong>, we offer professional Thai massage, sports/deep tissue massage, cupping therapy, and personalized sessions to recover, restore, and move better.
            </p>
            <p className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.45s", animationFillMode: "forwards" }}>
              We focus on <strong className="text-boneTeal">muscle and joint issues</strong>, tightness, pain and mobility—hands-on therapies tailored to your body. Book via <strong className="text-boneTeal">Fresha</strong>, DM on Facebook, or call <strong className="text-boneTeal">07501 082923</strong>. Email <strong className="text-boneTeal">boneandbodyhealing@gmail.com</strong>. Woman-owned; high praise on Fresha (5.0). Gift vouchers available. Convenient for Long Eaton, Toton and Beeston.
            </p>
            <p className="text-charcoal/85 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}>
              Listening to your body with evidence-based, holistic recovery. Ideal for back pain, alignment, postural issues and stress relief.
            </p>
            <a href="#contact" className="inline-block btn-aesthetic bg-gradient-to-r from-boneTeal to-boneGreen text-white font-semibold hover:shadow-cardHover hover:scale-105 transition-all duration-300 mt-2 animate-fade-in-up opacity-0 shine-hover" style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}>
              Book or contact us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
