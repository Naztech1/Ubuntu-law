import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const cases = [
    { ref: "#UBT-CR-2024-041", matter: "Criminal Matter — Fraud Charge", attorney: "E. Ubuntu Law, SC", status: "Active", date: "02 Jun 2025", statusClass: "badge-active" },
    { ref: "#UBT-CV-2024-089", matter: "Property Dispute — mitender Rd", attorney: "J. Chirwa", status: "Awaiting Hearing", date: "28 May 2025", statusClass: "badge-pending" },
    { ref: "#UBT-FAM-2025-003", matter: "Divorce Proceedings", attorney: "G. Tembo", status: "Mediation", date: "20 May 2025", statusClass: "badge-pending" }
  ];

  return (
    <div className="animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="font-serif text-3xl text-navy">Good morning, Thomas</h1>
          <p className="text-slate-500 text-sm mt-1">Here's an overview of your active matters</p>
        </div>
        <Link to="/contact" className="btn-primary py-2 px-6 text-sm no-underline text-center">
          + New Matter
        </Link>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-center gap-3 text-sm text-amber-800 mb-8 shadow-sm">
        <span className="text-xl">⚠️</span>
        <p><strong>Upcoming:</strong> Court hearing on 14 June 2025 at 09:00 — High Court, Courtroom 3</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-slate-200 border-t-4 border-t-gold rounded-lg p-5 shadow-sm">
          <div className="text-3xl font-serif text-navy">3</div>
          <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">Active Cases</div>
          <div className="text-xs text-green-600 mt-2">↑ 1 this month</div>
        </div>
        <div className="bg-white border border-slate-200 border-t-4 border-t-gold rounded-lg p-5 shadow-sm">
          <div className="text-3xl font-serif text-navy">1</div>
          <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">Upcoming Hearings</div>
          <div className="text-xs text-amber-600 mt-2">Next: Jun 14</div>
        </div>
        <div className="bg-white border border-slate-200 border-t-4 border-t-gold rounded-lg p-5 shadow-sm">
          <div className="text-3xl font-serif text-navy">7</div>
          <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">Documents</div>
          <div className="text-xs text-green-600 mt-2">↑ 2 new</div>
        </div>
        <div className="bg-white border border-slate-200 border-t-4 border-t-gold rounded-lg p-5 shadow-sm">
          <div className="text-3xl font-serif text-navy">K4,500</div>
          <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">Outstanding Balance</div>
          <div className="text-xs text-red-600 mt-2">Due Jul 1</div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
          <h3 className="font-serif text-navy font-bold">Active Cases Summary</h3>
          <Link to="/portal/cases" className="text-gold text-xs font-bold hover:underline">View All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50">
                <th className="p-4 text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-200">Case Ref</th>
                <th className="p-4 text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-200">Matter</th>
                <th className="p-4 text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-200">Attorney</th>
                <th className="p-4 text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-200">Status</th>
                <th className="p-4 text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-200">Last Update</th>
              </tr>
            </thead>
            <tbody>
              {cases.map((c, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0 text-sm">
                  <td className="p-4 font-bold text-navy">{c.ref}</td>
                  <td className="p-4 text-slate-700">{c.matter}</td>
                  <td className="p-4 text-slate-600">{c.attorney}</td>
                  <td className="p-4">
                    <span className={`badge ${c.statusClass}`}>{c.status}</span>
                  </td>
                  <td className="p-4 text-slate-500">{c.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
