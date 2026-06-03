import React from 'react';

const Cases = () => {
  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-serif text-3xl text-navy">My Cases</h1>
      </div>
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50">
              <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500">Ref</th>
              <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500">Matter</th>
              <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500">Attorney</th>
              <th className="p-4 text-xs font-bold uppercase tracking-widest text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-slate-100">
              <td className="p-4 font-bold text-navy">#UBT-CR-2024-041</td>
              <td className="p-4">Fraud Charge</td>
              <td className="p-4">E. Lexara, SC</td>
              <td className="p-4"><span className="badge badge-active">Active</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Cases;
