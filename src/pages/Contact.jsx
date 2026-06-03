import React from 'react';

const Contact = () => {
  return (
    <div className="animate-fade-in">
      <div className="hero py-16 md:py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="section-tag text-gold mb-2">Get In Touch</p>
          <h1 className="text-4xl md:text-5xl font-serif text-white leading-tight">
            Book Your <em className="text-gold not-italic">Free Consultation</em>
          </h1>
        </div>
      </div>

      <section className="section py-16 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
            <h3 className="font-serif text-2xl text-navy mb-8">Send Us a Message</h3>
            <form className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Full Name</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold" placeholder="Your full name" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Email Address</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold" placeholder="email@example.com" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Phone</label>
                  <input type="tel" className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold" placeholder="+260 9XX XXX XXX" />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Legal Matter</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold appearance-none">
                  <option>Select practice area</option>
                  <option>Criminal Law</option>
                  <option>Corporate Law</option>
                  <option>Family Law</option>
                  <option>Civil Litigation</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Brief Description</label>
                <textarea className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-sm h-32 resize-none focus:outline-none focus:ring-1 focus:ring-gold" placeholder="Briefly describe your legal matter..."></textarea>
              </div>
              <button type="button" className="btn-primary w-full py-4 uppercase tracking-widest">SUBMIT ENQUIRY</button>
            </form>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <strong className="block text-xs uppercase tracking-widest text-navy mb-2">📍 Office Address</strong>
              <p className="text-slate-600 text-sm leading-relaxed">
                Plot 4512, mitender<br />Lusaka Central Business District<br />Lusaka, Zambia
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <strong className="block text-xs uppercase tracking-widest text-navy mb-2">📞 Phone</strong>
              <p className="text-slate-600 text-sm leading-relaxed">
                +260 211 234 567<br />+260 977 123 456 (After hours)
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <strong className="block text-xs uppercase tracking-widest text-navy mb-2">✉️ Email</strong>
              <p className="text-slate-600 text-sm leading-relaxed">
                info@ubuntulaw.co.zm<br />portal@ubuntulaw.co.zm
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <strong className="block text-xs uppercase tracking-widest text-navy mb-2">🕐 Office Hours</strong>
              <p className="text-slate-600 text-sm leading-relaxed">
                Mon – Fri: 08:00 – 17:00<br />Saturday: 08:00 – 12:00
              </p>
            </div>
          </div>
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

export default Contact;
