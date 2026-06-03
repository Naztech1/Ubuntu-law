import React from 'react';

const Billing = () => {
  return (
    <div className="animate-fade-in">
      <h1 className="font-serif text-3xl text-navy mb-8">Billing</h1>
      <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-slate-500 shadow-sm">
        No pending invoices found.
      </div>
    </div>
  );
};

export default Billing;
