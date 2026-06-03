import React from 'react';

const Practice = () => {
  const areas = [
    {
      icon: "⚖️",
      title: "Criminal Law",
      desc: "From bail applications to High Court trials, our criminal defence team is on call 24/7. We handle murder, fraud, cybercrime, drug offences, and all summary matters. Our track record includes over 340 acquittals in the past decade.",
      tags: ["Bail Applications", "Criminal Defence", "Appeals", "Fraud & White Collar"]
    },
    {
      icon: "🏢",
      title: "Corporate & Commercial Law",
      desc: "We advise listed and private companies on mergers, acquisitions, joint ventures, regulatory compliance and shareholder disputes. Our corporate team has closed deals totalling over K2.4 billion in the past five years.",
      tags: ["M&A", "Contracts", "Company Formation", "Regulatory"]
    },
    {
      icon: "👨‍👩‍👧",
      title: "Family Law",
      desc: "Sensitive and compassionate handling of divorce, custody, maintenance, adoption and inheritance matters. We prioritise mediation-first approaches to minimise conflict and protect children's best interests.",
      tags: ["Divorce", "Child Custody", "Maintenance", "Adoption"]
    },
    {
      icon: "📋",
      title: "Civil Litigation",
      desc: "We pursue and defend civil claims in the Magistrates Court and High Court. Our litigators are skilled in property disputes, debt recovery, defamation, professional negligence and injunctive relief.",
      tags: ["Property Disputes", "Debt Recovery", "Injunctions", "Negligence"]
    }
  ];

  return (
    <div className="animate-fade-in">
      <div className="hero py-16 md:py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="section-tag text-gold mb-2">Expertise</p>
          <h1 className="text-4xl md:text-5xl font-serif text-white">Our <em className="text-gold not-italic">Practice Areas</em></h1>
        </div>
      </div>

      <section className="section py-16">
        <div className="flex flex-col gap-6">
          {areas.map((area, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm hover:shadow-md transition-all grid grid-cols-1 md:grid-cols-[80px_1fr] gap-8 items-start">
              <div className="bg-navy rounded-xl h-20 w-20 flex items-center justify-center text-4xl shadow-inner">
                {area.icon}
              </div>
              <div>
                <h3 className="font-serif text-navy text-2xl mb-3">{area.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm mb-6">{area.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {area.tags.map((tag, j) => (
                    <span key={j} className="bg-slate-50 border border-slate-200 px-3 py-1 rounded-full text-xs text-slate-500 font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-navy py-12 px-4 text-center">
        <div className="text-slate-400 text-sm">
          <strong className="text-gold">Ubuntu Law & Associates</strong> · Lusaka, Zambia · © 2025
        </div>
      </footer>
    </div>
  );
};

export default Practice;
