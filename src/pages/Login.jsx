import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Supporting both 'pass123' and '******' for convenience
    if (username === 'client' && (password === '******' || password === 'pass123')) {
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/portal/dashboard');
    } else {
      setError('Invalid credentials. Try: client / ******');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="bg-white border border-slate-200 rounded-xl shadow-xl p-10 w-full max-w-sm text-center">
        <div className="font-serif text-2xl text-navy mb-1">
          Ubuntu Law <span className="text-gold">& Associates</span>
        </div>
        <p className="text-slate-500 text-sm mb-8 tracking-tight">Client Portal — Secure Access</p>
        
        {error && (
          <div className="bg-red-50 text-red-600 text-xs py-3 px-4 rounded-lg mb-6 border border-red-100 italic">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5 text-left">
          <div>
            <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2 font-bold">Username / Email</label>
            <input
              type="text"
              className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. client"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2 font-bold">Password</label>
            <input
              type="password"
              className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="e.g. ******"
            />
          </div>
          <button type="submit" className="btn-primary w-full py-3 mt-2 shadow-lg shadow-gold/20 font-bold tracking-widest">
            SIGN IN
          </button>
        </form>
        
        <p className="mt-8 text-xs text-slate-400">
          Demo login: <strong className="text-slate-600">client</strong> / <strong className="text-slate-600">******</strong>
        </p>
        
        <Link to="/" className="inline-block mt-6 text-xs text-slate-500 hover:text-gold transition-colors">
          ← Back to website
        </Link>
      </div>
    </div>
  );
};

export default Login;
