import React from 'react';

const About = () => {
  return (
    <div className="animate-fade-in">
      <div className="hero py-16 md:py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="section-tag text-gold mb-2">Our Story</p>
          <h1 className="text-4xl md:text-5xl font-serif text-white leading-tight">
            Built on <em className="text-gold not-italic">Integrity</em>, Driven by Results
          </h1>
        </div>
      </div>

      <section className="section py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <p className="section-tag">WHO WE ARE</p>
            <h2 className="text-2xl font-serif text-navy mb-6">Zambia's Most Trusted Legal Partner</h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Founded in 1999 by Senior Counsel Eleanor Lexara, our firm has grown from a single-practitioner boutique into a multi-disciplinary powerhouse with 14 attorneys across four practice areas.
              </p>
              <p>
                We handle everything from high-profile criminal matters to complex corporate transactions. We believe every client deserves world-class legal representation regardless of the complexity of their matter.
              </p>
            </div>
          </div>

          <div className="bg-navy rounded-xl p-8 shadow-xl">
            <h3 className="text-gold font-serif text-xl mb-6">Our Values</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-lg border-l-4 border-gold text-slate-300">
                <span className="text-xl">⚖️</span>
                <span><strong className="text-white">Integrity</strong> — We keep our word, always</span>
              </div>
              <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-lg border-l-4 border-gold text-slate-300">
                <span className="text-xl">🎯</span>
                <span><strong className="text-white">Precision</strong> — Details win cases</span>
              </div>
              <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-lg border-l-4 border-gold text-slate-300">
                <span className="text-xl">🤝</span>
                <span><strong className="text-white">Transparency</strong> — No hidden fees, ever</span>
              </div>
              <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-lg border-l-4 border-gold text-slate-300">
                <span className="text-xl">💡</span>
                <span><strong className="text-white">Innovation</strong> — Modern legal tools</span>
              </div>
            </div>
          </div>
        </div>

        <div className="section-head">
          <p className="section-tag">THE TEAM</p>
          <h2 className="section-title">Meet Our Attorneys</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Eleanor Lexara, SC", role: "Founding Partner", area: "Criminal & Constitutional Law", icon: "👩🏾‍⚖️" },
            { name: "David Mwale, LLM", role: "Senior Partner", area: "Corporate & Commercial Law", icon: "👨🏾‍💼" },
            { name: "Grace Tembo, LLB", role: "Associate", area: "Family & Probate Law", icon: "👩🏽‍💼" },
            { name: "James Chirwa, LLM", role: "Associate", area: "Civil Litigation", icon: "👨🏻‍⚖️" }
          ].map((member, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-xl overflow-hidden text-center shadow-sm hover:shadow-md transition-all">
              <div className="h-40 bg-navy flex items-center justify-center text-5xl">
                {member.icon}
              </div>
              <div className="p-6">
                <h4 className="font-serif text-navy font-bold">{member.name}</h4>
                <div className="text-gold text-xs font-bold uppercase tracking-wider mb-2">{member.role}</div>
                <p className="text-xs text-slate-500">{member.area}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-navy py-12 px-4 text-center border-t border-slate-800">
        <div className="text-slate-400 text-sm">
          <strong className="text-gold">Ubuntu Law & Associates</strong> · Lusaka, Zambia · © 2025
        </div>
      </footer>
    </div>
  );
};

export default About;
